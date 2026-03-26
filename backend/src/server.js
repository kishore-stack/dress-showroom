
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import connectDB from "./config/db.js";
import productRoutes from "./routes/product.routes.js";
import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import cartRoutes from "./routes/cart.routes.js";
import orderRoutes from "./routes/order.routes.js";
import paymentRoutes from "./routes/payment.routes.js";
import { connectRedis } from "./config/redis.js";
import subcategoryRoutes from "./routes/subcategory.routes.js";




const app = express();

app.use(cors());
app.use(express.json());

connectDB();
connectRedis();

app.use("/api", productRoutes);
app.use("/api/auth", authRoutes);
app.use("/api", categoryRoutes);
app.use("/api", cartRoutes);
app.use("/api", orderRoutes);
app.use("/api", paymentRoutes);
app.use("/api", subcategoryRoutes);
console.log(process.env.RAZORPAY_KEY_ID);


app.get("/", (req, res) => {
  res.send("Dress Showroom API running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});