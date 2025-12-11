import React, { useEffect, useRef } from "react";
import ImageSlider from "./ImageSlider";
import Category from "./Category";
import { FaWater, FaBolt, FaIndustry, FaTools } from "react-icons/fa";
import { MdTrendingUp } from "react-icons/md";
import { FaRegEye } from "react-icons/fa";
import { FaCogs } from "react-icons/fa"; // تروس – عمليات إنتاج
import { GiFactory } from "react-icons/gi"; // مصنع
import { MdProduction } from "react-icons/md"; // إنتاج محدود
import videoFile from "../assets/welding.mp4";
import "../App.css";

import client1 from "../assets/logo1.jpg";
import client2 from "../assets/logo2.jpg";
import client3 from "../assets/logo3.jpg";
import client4 from "../assets/logo4.jpg";
import client5 from "../assets/logo5.jpg";
import client6 from "../assets/logo5.jpg";
import client7 from "../assets/logo6.jpg";
import client8 from "../assets/logo7.jpg";

export default function Home() {


const videoTextRef = useRef(null);

useEffect(() => {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          el.classList.add("vedioText--visible");
          obs.unobserve(el); // يظهر مرة واحدة فقط
        }
      });
    },
    { root: null, rootMargin: "0px 0px -20% 0px", threshold: 0.1 }
  );

  if (videoTextRef.current) observer.observe(videoTextRef.current);

  return () => observer.disconnect();
}, []);










const clientRefs = useRef([]);

useEffect(() => {
  clientRefs.current = clientRefs.current.slice(0, 8);

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const idx = Number(el.dataset.index || 0);
          el.style.transitionDelay = `${idx * 120}ms`;
          el.classList.add("client-logo--visible");
          obs.unobserve(el);
        }
      });
    },
    { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.1 }
  );

  clientRefs.current.forEach((c) => {
    if (c) observer.observe(c);
  });

  return () => observer.disconnect();
}, []);



  //-----------------------------------------------------------------
  const cardRefs = useRef([]);

  // نظف المرة الأولى لو رجعت تحط الكود تاني
  useEffect(() => {
    // تأكد إن الريفس بس بنفس عدد الكروت (لو عندك 4 كروت)
    cardRefs.current = cardRefs.current.slice(0, 4);

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            // تأخير بسيط متدرّج لو عايز (اختياري)
            const idx = Number(el.dataset.index || 0);
            el.style.transitionDelay = `${idx * 110}ms`;
            el.classList.add("visible");
            obs.unobserve(el); // امسحه لو عايز يظهر مرة واحدة فقط
          }
        });
      },
      { root: null, rootMargin: "0px 0px -10% 0px", threshold: 0.12 }
    );

    cardRefs.current.forEach((c) => {
      if (c) observer.observe(c);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div>
      {/* ======= Image Slider + overlapping cards wrapper ======= */}
      <div className="slider-wrapper">
        <ImageSlider />

        {/* ======= 4 كروت ======= */}
        <div className="cards-container">
          <div
            ref={(el) => (cardRefs.current[0] = el)}
            data-index={0}
            className="card card--primary"
          >
            <FaTools size={40} />
            <h3>Flexible Solutions</h3>
            <p>Bridging the Gap Between Local Needs and Global Trends</p>
          </div>

          <div
            ref={(el) => (cardRefs.current[1] = el)}
            data-index={1}
            className="card card--secondary"
          >
            <MdTrendingUp size={40} />
            <h3>High Performance</h3>
            <p>Exceptional Efficiency in Egyptian Manufacturing</p>
          </div>

          <div
            ref={(el) => (cardRefs.current[2] = el)}
            data-index={2}
            className="card card--primary"
          >
            <FaCogs size={40} />
            <h3>Product Design & Manufacture</h3>
            <p>Innovative Design for Mass Production</p>
          </div>

          <div
            ref={(el) => (cardRefs.current[3] = el)}
            data-index={3}
            className="card card--secondary"
          >
            <FaRegEye size={40} />
            <h3>No Hidden Issues</h3>
            <p>What You See is What You Get</p>
          </div>
        </div>
      </div>

      {/* ======= الفيديو ======= */}
<div className="vediom"

>

        <video className="vedios"
          src={videoFile}
          autoPlay
          muted
          loop

        />
        <div  className="video-overlay">
          <div   className="vedioText vedioText--hidden"
  ref={videoTextRef}
  data-index="0">
            <h2  className="video-title">
              About Us
            </h2>
            <p className="paragraph">
              {" "}
              The Engineering Company for Advanced Industries is one of the
              Egyptian companies that was established with Egyptian capital to
              serve the national industries in Egypt. It specializes in the
              field of manufacturing utility equipment (water – sewage –
              industrial sewage). As the company provides, through its
              distinguished and diverse production, all the tasks needed by the
              water and sanitation sector, through a group of the most qualified
              engineers, technicians and workers, and with the latest technology
              in this field of equipment and machines.
            </p>
          </div>
        </div>
      </div>

      {/* ======== Stats Section ======== */}
      <div className="stats-section">
        <div className="stat-box">
          <h2>20+</h2>
          <p>Years of Experience</p>
        </div>

        <div className="stat-box">
          <h2>150+</h2>
          <p>Happy Clients</p>
        </div>

        <div className="stat-box">
          <h2>250+</h2>
          <p>Team Employees</p>
        </div>

        <div className="stat-box">
          <h2>12+</h2>
          <p>Total Projects</p>
        </div>
      </div>

      {/* ======= Categories ======= */}
      <Category />

      {/* ======= Our Clients Section ======= */}
      <div className="clients-section">
  <h2>Our Clients</h2>
  <div className="clients-grid">
    <img
      src={client1}
      alt="client1"
      className="client-logo client-logo--hidden"
      data-index={0}
      ref={(el) => (clientRefs.current[0] = el)}
    />
    <img
      src={client2}
      alt="client2"
      className="client-logo client-logo--hidden"
      data-index={1}
      ref={(el) => (clientRefs.current[1] = el)}
    />
    <img
      src={client3}
      alt="client3"
      className="client-logo client-logo--hidden"
      data-index={2}
      ref={(el) => (clientRefs.current[2] = el)}
    />
    <img
      src={client4}
      alt="client4"
      className="client-logo client-logo--hidden"
      data-index={3}
      ref={(el) => (clientRefs.current[3] = el)}
    />
    <img
      src={client5}
      alt="client5"
      className="client-logo client-logo--hidden"
      data-index={4}
      ref={(el) => (clientRefs.current[4] = el)}
    />
    <img
      src={client6}
      alt="client6"
      className="client-logo client-logo--hidden"
      data-index={5}
      ref={(el) => (clientRefs.current[5] = el)}
    />
    <img
      src={client7}
      alt="client7"
      className="client-logo client-logo--hidden"
      data-index={6}
      ref={(el) => (clientRefs.current[6] = el)}
    />
    <img
      src={client8}
      alt="client8"
      className="client-logo client-logo--hidden"
      data-index={7}
      ref={(el) => (clientRefs.current[7] = el)}
    />
  </div>
</div>

    </div>
  );
}
