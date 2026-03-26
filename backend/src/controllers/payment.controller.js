import razorpay from "../services/razorpay.service.js";
import crypto from "crypto";

import Order from "../models/order.model.js";
import Cart from "../models/cart.model.js";

export const createPaymentOrder = async (req, res) => {
  try {

    const { amount } = req.body;

    const options = {
      amount: amount * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order = await razorpay.orders.create(options);

    res.json(order);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};


export const verifyPayment = async (req, res) => {
  try {

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = req.body;

    const body = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({
        success: false,
        message: "Payment verification failed"
      });
    }

    // find order using Razorpay order id
    const order = await Order.findOne({ razorpayOrderId: razorpay_order_id });

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // update payment details
    order.paymentStatus = "paid";
    order.paymentId = razorpay_payment_id;
    order.paidAt = new Date();

    await order.save();

    // clear cart after successful payment
    const cart = await Cart.findOne({ user: order.user });

    if (cart) {
      cart.items = [];
      await cart.save();
    }

    res.json({
      success: true,
      message: "Payment verified and order updated"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};