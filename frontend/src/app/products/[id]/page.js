"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import API from "@/services/api";
import Image from "next/image";
import { useCart } from "@/context/CartContext";



export default function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await API.get(`/products/${id}`);
    
        setProduct(res.data); 
    };

    if (id) fetchProduct();
  }, [id]);

  if (!product) return <p>Loading...</p>;
return (
  <div className="bg-gray-100 min-h-screen py-10">
    
    {/* CENTER CONTAINER */}
    <div className="max-w-6xl mx-auto bg-white p-6 rounded shadow">

      <div className="grid md:grid-cols-2 gap-10 items-center">

        {/* IMAGE SECTION */}
        <div className="flex justify-center">
          <div className="w-[350px] h-[400px] bg-white flex items-center justify-center">
            <Image
              src={
                product.images?.[0] || "/placeholder.png"
              }
              alt={product.name}
              width={400}
              height={400}
              className="max-h-full object-contain"
            />
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div>
          <h1 className="text-2xl font-bold text-black">
            {product.name}
          </h1>

          <p className="text-xl text-gray-800 mt-2">
            ₹{product.price}
          </p>

          <p className="mt-4 text-gray-600">
            {product.description || "No description available"}
          </p>

          <button
            onClick={() => {
              addToCart(product);
              setMessage("Added to cart ✅");
              setTimeout(() => setMessage(""), 2000);
            }}
            className="mt-6 bg-yellow-400 hover:bg-yellow-500 text-black px-6 py-2 rounded"
          >
            Add to Cart
          </button>

          {message && (
            <p className="text-green-600 mt-2">{message}</p>
          )}
        </div>

      </div>
    </div>
  </div>
);
}