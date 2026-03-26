"use client";

import { useState, useEffect } from "react";
import API from "@/services/api";
import useAdminAuth from "@/utils/useAuth";

export default function AddProduct() {
  useAdminAuth();

  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    subCategory: "",
    sizes: "",
    colors: "",
    stock: "",
    description: "",
    image: null,
  });

  // 🔥 fetch categories
  useEffect(() => {
    API.get("/categories").then((res) => {
      console.log("CATEGORIES:", res.data);
      setCategories(res.data);
    });
  }, []);

  // 🔥 fetch subcategories
  useEffect(() => {
    if (form.category) {
      API.get("/subcategories").then((res) => {
        const filtered = res.data.filter(
          (sub) => sub.category._id === form.category
        );
        setSubCategories(filtered);
      });
    }
  }, [form.category]);

  const handleSubmit = async () => {
    try {
      const data = new FormData();

      data.append("name", form.name);
      data.append("price", form.price);
      data.append("category", form.category);
      data.append("subCategory", form.subCategory);
      data.append("sizes", form.sizes);
      data.append("colors", form.colors);
      data.append("stock", form.stock);
      data.append("description", form.description);
      data.append("image", form.image);

      await API.post("/products", data);

      alert("Product added successfully");
    } catch (err) {
      console.log(err);
      alert("Error adding product");
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-900 text-white">
      <div className="bg-black p-6 rounded w-[400px] space-y-3">

        <h1>Add Product</h1>

        <input placeholder="Name" onChange={(e)=>setForm({...form,name:e.target.value})} className="input" />
        <input placeholder="Price" onChange={(e)=>setForm({...form,price:e.target.value})} className="input" />

        {/* CATEGORY */}
        <select onChange={(e)=>setForm({...form,category:e.target.value})} className="input">
          <option>Select Category</option>
          {categories.map((c)=>(
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>

        {/* SUBCATEGORY */}
        <select onChange={(e)=>setForm({...form,subCategory:e.target.value})} className="input">
          <option>Select SubCategory</option>
          {subCategories.map((s)=>(
            <option key={s._id} value={s._id}>{s.name}</option>
          ))}
        </select>

        <input placeholder="Sizes S,M,L" onChange={(e)=>setForm({...form,sizes:e.target.value})} className="input" />
        <input placeholder="Colors Black,White" onChange={(e)=>setForm({...form,colors:e.target.value})} className="input" />
        <input placeholder="Stock" onChange={(e)=>setForm({...form,stock:e.target.value})} className="input" />

        <input type="file" onChange={(e)=>setForm({...form,image:e.target.files[0]})} className="input" />

        <textarea placeholder="Description" onChange={(e)=>setForm({...form,description:e.target.value})} className="input" />

        <button onClick={handleSubmit} className="bg-blue-600 p-2 w-full">
          Add Product
        </button>

      </div>
    </div>
  );
}