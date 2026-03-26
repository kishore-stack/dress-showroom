import express from "express";
import { createOrder, getUserOrders } from "../controllers/order.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/orders", authMiddleware, createOrder);

router.get("/orders", authMiddleware, getUserOrders);

export default router;