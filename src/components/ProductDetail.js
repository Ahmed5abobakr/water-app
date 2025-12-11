// src/components/ProductDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import products from "../data/products"; // ملف المنتجات عندك

import "../App.css"; // أو استبدله بمسار الـ CSS الخاص بالـ component لو عندك

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="pd-empty">
        <h2 style={{ color: "#0c139eaa" }}>This Product Is UnAvaila</h2>
        <Link to="/all-products" className="pd-back">Back To Product</Link>
      </div>
    );
  }

  const {
    img,
    name,
    desc,
    featTit,
    featDes,
    appTit,
    appDesc,
    price,
    categoryId
  } = product;

  // related: منتجات من نفس الفئة، استبعد المنتج الحالي، واظهر حتى 4 منتجات
  const related = products
    .filter((p) => p.categoryId === categoryId && p.id !== id)
    .slice(0, 4);

  return (
    <div className="pd-wrapper">
      <Link to="/all-products" className="pd-back">← Back To Products</Link>

      <div className="pd-grid">
        {/* الصورة - العمود الأيسر */}
        <div className="pd-image-col">
          {img ? (
            <img src={img} alt={name || "product image"} className="pd-image" />
          ) : (
            <div className="pd-image-placeholder">No image</div>
          )}
        </div>

        {/* المحتوى - العمود الأيمن */}
        <div className="pd-content-col">
          {name && <h1 className="pd-name">{name}</h1>}

          {/* الوصف العام */}
          {desc && <p className="pd-desc">{desc}</p>}

          {/* المميزات */}
          {featTit && (
            <div className="pd-section">
              <h3 className="pd-section-title">{featTit}</h3>
              {featDes && <p className="pd-section-body">{featDes}</p>}
            </div>
          )}

          {/* التطبيق او الاستخدام */}
          {appTit && (
            <div className="pd-section">
              <h3 className="pd-section-title">{appTit}</h3>
              {appDesc && <p className="pd-section-body">{appDesc}</p>}
            </div>
          )}

          {/* السعر وزرار طلب (اختياري لو موجود سعر) */}
          {typeof price !== "undefined" && (
            <div className="pd-action-row">
              
              <button className="pd-order-btn">Order Now</button>
            </div>
          )}
        </div>
      </div>

      {/* ===== Related products section (تحت الصورة والكلام) ===== */}
      <div className="related-section">
        <h2 className="related-title">Related Products</h2>

        {related.length === 0 ? (
          <p className="related-empty">There Is No Available Products Now</p>
        ) : (
          <div className="related-grid">
            {related.map((p) => (
              <div key={p.id} className="related-card">
                <Link to={`/product/${p.id}`} className="related-link">
                  <div className="related-image-wrap">
                    {p.img ? (
                      <img src={p.img} alt={p.name} className="related-image" />
                    ) : (
                      <div className="related-noimg">No image</div>
                    )}
                  </div>
                </Link>

                <Link to={`/product/${p.id}`} className="related-name">
                  {p.name}
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
