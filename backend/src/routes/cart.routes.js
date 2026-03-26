import express from "express";

import authMiddleware from "../middlewares/auth.middleware.js";
import {
  addToCart,
  getCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from "../controllers/cart.controller.js";

const router = express.Router();

router.post("/cart", authMiddleware, addToCart);

router.get("/cart", authMiddleware, getCart);

router.put("/cart", authMiddleware, updateCartItem);

router.delete("/cart/:productId", authMiddleware, removeFromCart);

router.delete("/cart", authMiddleware, clearCart);

export default router;