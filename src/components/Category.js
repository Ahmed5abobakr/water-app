// src/components/Category.js
import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import products from "../data/products";

const categories = [
  { id: "1", name: "WATER TANK", img: require("../assets/cat4.jpg") },
  { id: "2", name: "WATER MIXER", img: require("../assets/cat1.jpg") },
  { id: "3", name: "WATER GATES", img: require("../assets/cat3.jpg") },
  { id: "4", name: "WASTE CONVEYOR BUILT", img: require("../assets/cat5.jpg") },
  { id: "5", name: "PRETREATMENT EQUIPMENT", img: require("../assets/cat7.jpg") },
  { id: "6", name: "INNSTALLATION CONNECTIONS", img: require("../assets/cat6.jpg") },
  { id: "7", name: "FLOW CONTROL EQUIPMENT", img: require("../assets/cat2.jpg") },
  { id: "8", name: "BUTTER FLY VALVES", img: require("../assets/cat9.jpg") },
];

export default function Category() {
  const cardsRef = useRef([]);

  useEffect(() => {
    // صفات الـ observer
    const observerOptions = {
      root: null, // ال viewport
      rootMargin: "0px 0px -10% 0px", // ممكن تغيره لو عايز الكشف قبل/بعد الظهور
      threshold: 0.15, // لما 15% من الكارت يبقى ظاهر، اعتبره in view
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const el = entry.target;
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          // لو عايز الكارت يتوقف عن المشاهدة بعد ما دخل (لأداء أفضل)
          observer.unobserve(el);
        }
      });
    }, observerOptions);

    cardsRef.current.forEach((c) => {
      if (c) observer.observe(c);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h1 style={{ color: "#1082ecaa", textAlign: "center" }}>Our Category</h1>

      <div
        style={{
          display: "grid",
          gap: 20,
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          marginTop: 20,
        }}
      >
        {categories.map((c, idx) => (
          <div
            key={c.id}
            ref={(el) => (cardsRef.current[idx] = el)}
            className="cat-card slide-card"
            style={{
              background: "#fff",
              borderRadius: 12,
              overflow: "hidden",
              transition: "0.3s",
              cursor: "pointer",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
            // نستخدم متغير CSS لتأخير متدرج لو حابب (stagger)
            data-index={idx}
          >
            <Link
              to={`/category/${c.id}`}
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "block",
              }}
            >
              <img
                src={c.img}
                alt={c.name}
                style={{
                  width: "100%",
                  height: "250px",
                  objectFit: "cover",
                  display: "block",
                  borderBottom: "1px solid #bec1c2",
                }}
              />
              <div style={{ padding: 16 }}>
                <h3
                  style={{
                    margin: 0,
                    color: "#1082ec",
                    fontSize: "1.1rem",
                    textAlign: "center",
                  }}
                >
                  {c.name}
                </h3>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* CSS: حطّه في نفس الملف داخل <style> */}
      <style>
        {`
          /* الحالة الابتدائية: خارج المكان وشفافية 0 */
          .slide-card {
            transform: translateX(80px);
            opacity: 0;
            will-change: transform, opacity;
          }

          /* لما يدخل بالـ scroll نضيف in-view */
          .slide-card.in-view {
            animation: slideIn 0.7s ease forwards;
            /* stagger: كل كارت يتأخر شوية حسب الـ index (اختياري) */
            animation-delay: calc(var(--i, 0) * 80ms);
          }

          /* لو عايز تستخدم stagger اعد تعيين متغير --i لكل عنصر من جافاسكربت أو عن طريق attribute */
          /* الهوفر بتاعك */
          .cat-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 10px 25px rgba(0,0,0,0.15);
          }

          @keyframes slideIn {
            from {
              transform: translateX(80px);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
        `}
      </style>
    </div>
  );
}
