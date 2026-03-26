// controllers/subCategory.controller.js
import SubCategory from "../models/subCategory.model.js";

export const createSubCategory = async (req, res) => {
  try {
    const sub = new SubCategory({
      name: req.body.name,
      category: req.body.category
    });

    const saved = await sub.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSubCategories = async (req, res) => {
  const subs = await SubCategory.find().populate("category");
  res.json(subs);
};