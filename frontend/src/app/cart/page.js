"use client";

import { useCart } from "@/context/CartContext";
import Image from "next/image";

export default function CartPage() {
  const { cart, removeFromCart, increaseQty, decreaseQty } = useCart();

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item._id}
              className="border p-3 mb-2 flex gap-4 items-center"
            >
              <Image
                src={item.images?.[0] || "/placeholder.png"}
                alt={item.name}
                width={100}
                height={80}
                className="object-cover rounded"
              />

              <div className="flex-1">
                <h2>{item.name}</h2>
                <p>₹{item.price}</p>

                {/* 🔄 Quantity controls */}
                <div className="flex items-center gap-2 mt-2">
                  <button
                    onClick={() => decreaseQty(item._id)}
                    className="px-2 bg-gray-300"
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    onClick={() => increaseQty(item._id)}
                    className="px-2 bg-gray-300"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* ❌ Remove */}
              <button
                onClick={() => removeFromCart(item._id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          {/* 💰 Total */}
          <h2 className="text-xl font-bold mt-4">
            Total: ₹{totalPrice}
          </h2>
        </>
      )}
    </div>
  );
}