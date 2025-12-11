// src/components/ImageSlider.js
import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

// استبدل الامتداد باللي موجود عندك في assets
import slide1 from "../assets/slide1.jpg";
import slide2 from "../assets/slide2.jpg";
import slide3 from "../assets/slide3.jpg";
import slide4 from "../assets/slide4.jpg";



export default function ImageSlider() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);

  // ======= New ref for smooth scroll animation =======
  const textRef = useRef(null);

  const images = [
    { src: slide1, text: "Engineering Company Advanced Industries"  ,text1: " About Us The Engineering Company for Advanced Industries is one of the Egyptian companies that was established with Egyptian capital to serve the national industries in Egypt" },
    { src: slide2, text: "Engineering Company Advanced Industries"  ,text1: " About Us The Engineering Company for Advanced Industries is one of the Egyptian companies that was established with Egyptian capital to serve the national industries in Egypt" },
    { src: slide3, text: "Our Services"  ,   text1:"company design and manufacture of sewage, drinking water and irrigation equipment" },
    { src: slide4, text: "Our Services"  ,   text1:"company design and manufacture of sewage, drinking water and irrigation equipment" },
  ];




  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // ======= IntersectionObserver for smooth appear =======
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-text--visible");
            obs.unobserve(entry.target); // يظهر مرة واحدة
          }
        });
      },
      { threshold: 0.2 }
    );

    if (textRef.current) observer.observe(textRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div className="slider-container">
      <img src={images[index].src} alt="slide" className="slide-image" />

      <div className="slide-text slide-text--hidden" ref={textRef}>
        <h2>{images[index].text}</h2>
        <p>{images[index].text1}</p>
        <button className="readMoreBtn" onClick={() => navigate("/about-us")}>
          Read More
        </button>
      </div>
    </div>
  );
}
