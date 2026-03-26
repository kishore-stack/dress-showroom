import express from "express";
import { createPaymentOrder } from "../controllers/payment.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import { verifyPayment } from "../controllers/payment.controller.js";



const router = express.Router();

router.post("/payment/order", authMiddleware, createPaymentOrder);

router.post("/payment/verify", authMiddleware, verifyPayment);

export default router;