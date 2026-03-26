"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext"; 
import API from "@/services/api";
import { useState,useEffect } from "react";// ✅ IMPORTANT

export default function ProductCard({ product }) {
  const { addToCart } = useCart(); // ✅
  const [user, setUser] = useState(null);

useEffect(() => {
  const data = localStorage.getItem("user");
  if (data) setUser(JSON.parse(data));
}, []);

  return (
<div className="border rounded-lg p-3 shadow hover:shadow-lg transition bg-gray-900">

  <Link href={`/products/${product._id}`}>
    <div className="w-full h-40 bg-white flex items-center justify-center rounded">
      <Image
        src={product.images?.[0] || "/placeholder.png"}
        alt={product.name}
        width={300}
        height={200}
        className="max-h-full object-contain"
      />
    </div>
  </Link>

  <h2 className="font-semibold mt-2">{product.name}</h2>
  <p className="text-gray-400">₹{product.price}</p>

  <div className="flex gap-2 mt-2">
    <button className="bg-blue-600 px-3 py-1 rounded">Add to Cart</button>
    <button className="bg-red-500 px-3 py-1 rounded">Delete</button>
  </div>

</div>
  );
}