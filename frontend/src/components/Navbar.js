"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const router = useRouter();
  const pathname = usePathname();

  // 🔥 Always sync user from localStorage
  useEffect(() => {
    const syncUser = () => {
      const data = localStorage.getItem("user");
      setUser(data ? JSON.parse(data) : null);
    };

    syncUser();

    // listen for changes
    window.addEventListener("storage", syncUser);

    return () => window.removeEventListener("storage", syncUser);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    router.replace("/login");
  };

  return (
    <div className="flex justify-between p-4 bg-black text-white">
      <h1>Dress Showroom</h1>

      <div className="flex gap-4 items-center">
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>

        {/* 🔥 ONLY show login/register on login/register pages */}
        {!user && (pathname === "/login" || pathname === "/register") && (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
 <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded"
            >
              Logout
            </button>
        {/* 🔥 Logged in */}
        {user && (
          <>
            {user.role === "admin" && (
              <Link href="/add-product">Add Product</Link>
            )}

           
          </>
        )}
      </div>
    </div>
  );
}