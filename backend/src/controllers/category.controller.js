import Category from "../models/category.model.js";

export const createCategory = async (req, res) => {
  try {

    const category = new Category({
      name: req.body.name
    });

    const saved = await category.save();

    res.status(201).json(saved);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};