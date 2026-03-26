import { compressImage } from "../services/image.service.js";
import Product from "../models/product.model.js";
import redisClient from "../config/redis.js";
import { clearProductCache } from "../config/redis.js";
import { uploadToS3 } from "../services/s3.service.js";

export const createProduct = async (req, res) => {
  
  try {

    const { name, price, category, description } = req.body;

    let imageUrl = "";

    if (req.file) {
      const compressedImage = await compressImage(req.file.buffer);

      const fileName = `${Date.now()}.webp`;

      imageUrl = await uploadToS3(compressedImage, fileName);
    }

    const product = new Product({
      name,
      price: Number(price),
      category,
      description,
      images: imageUrl ? [imageUrl] : []
    });

    const savedProduct = await product.save();
    await clearProductCache();

    res.status(201).json(savedProduct);


  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error creating product",
      error: error.message
    });
  }
};
export const getProducts = async (req, res) => {
  try {

    const {
      category,
      size,
      minPrice,
      maxPrice,
      search,
      page = 1,
      limit = 10
    } = req.query;

    const cacheKey = `products:${JSON.stringify(req.query)}`;

    // 🔥 CHECK CACHE FIRST
    const cachedData = await redisClient.get(cacheKey);

    if (cachedData) {
      console.log("Serving from Redis");
      return res.status(200).json(JSON.parse(cachedData));
    }

    let filter = {};

    if (category) {
      filter.category = category;
    }

    if (size) {
      filter.sizes = { $in: [size] };
    }

    if (minPrice || maxPrice) {
      filter.price = {};

      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } }
      ];
    }

    const pageNumber = Number(page);
    const limitNumber = Number(limit);
    const skip = (pageNumber - 1) * limitNumber;

    const products = await Product.find(filter)
      .skip(skip)
      .limit(limitNumber);

    const totalProducts = await Product.countDocuments(filter);

    const responseData = {
      totalProducts,
      currentPage: pageNumber,
      totalPages: Math.ceil(totalProducts / limitNumber),
      products
    };

    // 🔥 STORE IN REDIS
    await redisClient.setEx(
      cacheKey,
      60,
      JSON.stringify(responseData)
    );

    console.log("Serving from MongoDB");

    res.status(200).json(responseData);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching products",
      error: error.message
    });
  }
};
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(product);

  } catch (error) {
    res.status(500).json({
      message: "Error fetching product",
      error: error.message
    });
  }
};


// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {

  const updatedProduct = await Product.findByIdAndUpdate(
  req.params.id,
  req.body,
  { returnDocument: "after" }
);
await clearProductCache();
    if (!updatedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json(updatedProduct);

  } catch (error) {
    res.status(500).json({
      message: "Error updating product",
      error: error.message
    });
  }
};


// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {

    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    await clearProductCache();

    if (!deletedProduct) {
      return res.status(404).json({
        message: "Product not found"
      });
    }

    res.status(200).json({
      message: "Product deleted successfully"
    });

  } catch (error) {
    res.status(500).json({
      message: "Error deleting product",
      error: error.message
    });
  }
};