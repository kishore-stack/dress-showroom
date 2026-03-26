import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";
import razorpay from "../services/razorpay.service.js";

export const createOrder = async (req, res) => {
  try {

    const userId = req.user._id;

    const cart = await Cart.findOne({ user: userId }).populate("items.product");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    let totalAmount = 0;

    const orderItems = cart.items.map(item => {

      const price = item.product.price;

      totalAmount += price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
        price
      };
    });

    const order = new Order({
      user: userId,
      items: orderItems,
      totalAmount,
      paymentStatus: "pending"
    });

    await order.save();

    const razorpayOrder = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: "INR",
      receipt: order._id.toString()
    });

    order.razorpayOrderId = razorpayOrder.id;
    await order.save();

    res.status(201).json({
      orderId: order._id,
      razorpayOrderId: razorpayOrder.id,
      amount: totalAmount,
      currency: "INR"
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getUserOrders = async (req, res) => {

  const orders = await Order.find({ user: req.user._id })
    .populate("items.product");

  res.json(orders);
};