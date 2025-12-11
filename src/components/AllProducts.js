// src/components/AllProducts.js
import React from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

const categories = [
  { id: "1", name: "WATER TANK", img: require("../assets/cat4.jpg") },
  { id: "2", name: "WATER MIXER", img: require("../assets/cat1.jpg") },
  { id: "3", name: "WATER GATES", img: require("../assets/cat3.jpg") },
  { id: "4", name: "WASTE CONVEYOR BUILT", img: require("../assets/cat5.jpg") },
  { id: "5", name: "PRETREATMENT EQUIPMENT", img: require("../assets/prod11.webp") },
  { id: "6", name: "INNSTALLATION CONNECTIONS", img: require("../assets/cat6.jpg") },
  { id: "7", name: "FLOW CONTROL EQUIPMENT", img: require("../assets/cat2.jpg") },
  { id: "8", name: "BUTTER FLY VALVES", img: require("../assets/cat9.jpg") },
  { id: "9", name: "BRIDGES", img: require("../assets/cat7.jpg") }
];

export default function AllProducts() {
  return (
    <div className="products-container">
      {/* ===== Sidebar ===== */}
      <aside className="sidebar">
        <h2>Categories</h2>
        <ul>
          {categories.map(c => {
            const count = products.filter(p => p.categoryId === c.id).length;
            return (
              <li key={c.id}>
                <Link to={`/category/${c.id}`}>
                  {c.name} ({count})
                </Link>
              </li>
            );
          })}
        </ul>
      </aside>

      {/* ===== Products Grid ===== */}
      <main className="products-grid">
        <h1>All Products</h1>
        <div className="grid">
          {products.map(p => (
            <Link key={p.id} to={`/product/${p.id}`} className="product-card">
              <img src={p.img} alt={p.name} />
              <div className="product-info">
                <h3>{p.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
