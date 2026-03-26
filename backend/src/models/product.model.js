import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },

    description: {
      type: String
    },

   category: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Category",
  required: true
},

subCategory: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "SubCategory"
},

    price: {
      type: Number,
      required: true
    },

    discount: {
      type: Number,
      default: 0
    },

    sizes: {
      type: [String]
    },

    colors: {
      type: [String]
    },

    stock: {
      type: Number,
      default: 0
    },

    images: {
      type: [String] // S3 URLs
    },

    rating: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

const Product = mongoose.model("Product", productSchema);

export default Product;