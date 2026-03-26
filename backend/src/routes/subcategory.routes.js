// routes/subCategory.routes.js
import express from "express";
import { createSubCategory, getSubCategories } from "../controllers/subcategory.controller.js";

const router = express.Router();

router.post("/subcategories", createSubCategory);
router.get("/subcategories", getSubCategories);

export default router;