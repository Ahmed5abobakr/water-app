// src/components/CategoryDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products";

const categories = [
  { id: "1", name: "WATER TANK" },
  { id: "2", name: "WATER MIXER" },
  { id: "3", name: "WATER GATES" },
  { id: "4", name: "WASTE CONVEYOR BUILT" },
  { id: "5", name: "PRETREATMENT EQUIPMENT" },
  { id: "6", name: "INNSTALLATION CONNECTIONS" },
  { id: "7", name: "FLOW CONTROL EQUIPMENT" },
  { id: "8", name: "BUTTER FLY VALVES" },
  { id: "8", name: "BRIDGES" }
];

export default function CategoryDetail() {
  const { id } = useParams();
  const category = categories.find(c => c.id === id);
  const filteredProducts = products.filter(p => p.categoryId === id);

  if (!category) return <h2 style={{ padding: 16 }}>Category Not Found</h2>;

  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ color: "#0c139eaa" }}>{category.name}</h1>

      <div style={{ marginTop: 12 }}>
        {filteredProducts.length === 0 ? (
          <p>No products in this category.</p>
        ) : (
          <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))" }}>
            {filteredProducts.map(p => (
              <Link key={p.id} to={`/product/${p.id}`} style={{ textDecoration: "none", color: "inherit" }}>
                <div style={{ background: "#fff", borderRadius: 8, overflow: "hidden", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
                  <img src={p.img} alt={p.name} style={{ width: "100%", height: 140, objectFit: "cover" }} />
                  <div style={{ padding: 12 }}>
                    <h3 style={{ margin: 0, color: "#0c139eaa" }}>{p.name}</h3>
                    <p style={{ margin: "6px 0 0", color: "#333" }}>{p.price} جنيه</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
