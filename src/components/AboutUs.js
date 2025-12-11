// src/components/AboutUs.js
import React from "react";
import "../App.css";

// استورد صور الأقسام من src/assets/ ... 
// تأكد إن الملفات دي موجودة فعلاً بملفاتك:
// about-1.webp ... about-8.webp
// iso-1.webp و iso-2.webp لشهادات الجودة
import storyImg from "../assets/about-1.webp";
import servicesImg from "../assets/about-2.webp";
import coversImg from "../assets/about-3.webp";
import gatesImg from "../assets/about-4.webp";
import jointsImg from "../assets/about-5.webp";
import pipesImg from "../assets/about-6.webp";
import tanksImg from "../assets/about-7.webp";
import partsImg from "../assets/about-8.webp";
// لو الـ certs حقيقي ملف تاني، استبدل المسار هنا
import certsImg from "../assets/about-4.webp"; // <--- لاحظ التكرار، غيّره لو عندك ملف مختلف
import iso1 from "../assets/iso-1.webp";
import iso2 from "../assets/iso-2.webp";

export default function AboutUs() {
  const sections = [
    {
      id: "story",
      title: "Our Story",
      subtitle: "Engineering Company Advanced Industries",
      text: `The Engineering Company for Advanced Industries is one of the Egyptian companies that was established with Egyptian capital to serve the national industries in Egypt. It specializes in the field of manufacturing utility equipment (water – sewage – industrial sewage). As the company provides, through its distinguished and diverse production, all the tasks needed by the water and sanitation sector, through a group of the most qualified engineers, technicians and workers, and with the latest technology in this field of equipment and machines.`,
      img: storyImg,
    },
    {
      id: "services",
      title: "Our Services",
      subtitle: "The company produces the following works",
      text: `First : design and manufacture of sewage, drinking water and irrigation equipment such as: Manual and Mechanical Screens, Conveyor Belts, Primary and Final settlement tanks, Oil and grease scraper, Spiral removal, Sand removal sweeper, Sand and floating slag separator, Sand classifier, Sludge thickener, Clarifiers, Slow and fast mixers, Gravel filters, Surface aerators.`,
      img: servicesImg,
    },
    {
      id: "covers",
      title: "Covers",
      subtitle: "We manufacture all types and sizes of sewage covers",
      text: `We manufacture all types and sizes of sewage covers from cast iron and GRP (Glass Reinforced Plastic).`,
      img: coversImg,
    },
    {
      id: "gates",
      title: "Gates",
      subtitle: "Penstock, rectangular and sluice gates",
      text: `1- Circular gates (penstock – mounting wall – mounting flange) made of ductile iron up to 50GGG, gray iron up to 25GG, aluminum, stainless steel, and steel treated with galvanization or painted with epoxy with diameters from 150 mm to 3000 mm.
2- Rectangular gates (gate Sluice) for open channels up to width 6000 mm and height 4000 mm.
3- Square reservation gates installed on square openings and operated manually.`,
      img: gatesImg,
    },
    {
      id: "joints",
      title: "Joints",
      subtitle: "All types of joints (pressure & quick repair)",
      text: `The company manufactures all types of joints:
1- Disassembly and assembly joints from flexible cast iron up to 50GGG and gray cast iron up to 25GG and epoxy-coated steel from diameter 80 mm to 2600 mm.
2- Flexible Joints and quick repair joints for water line pipes.`,
      img: jointsImg,
    },
    {
      id: "pipes",
      title: "Pipes",
      subtitle: "Longitudinally welded steel pipes",
      text: `The company manufactures longitudinally welded steel pipes of all diameters and thicknesses; subject to X-ray inspection tests (sonic / ultra / x-ray).`,
      img: pipesImg,
    },
    {
      id: "tanks",
      title: "Tanks",
      subtitle: "Design & manufacture of tanks",
      text: `Designs and manufactures tanks of all types and diameters according to required capacity made from epoxy-treated steel and stainless steel (ST.ST). Subject to ultrasonic/x-ray inspection and hydraulic tests.`,
      img: tanksImg,
    },
    {
      id: "parts",
      title: "Special Parts & Flanges",
      subtitle: "Elbows, joints, and large parts",
      text: `Manufactures special parts (elbows – joints – pipes) up to diameter 3000 mm from epoxy-coated steel.`,
      img: partsImg,
    },
    {
      id: "certs",
      title: "Our Certificates",
      subtitle: "Quality & inspection",
      text: `We follow strict quality controls and our products are subject to inspection tests (ultrasonic, x-ray, hydraulic) to ensure compliance with industry standards.`,
      img: certsImg,
    },
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <h1>About Us</h1>
        <p className="lead">You can know more about us</p>
      </div>

      <div className="about-content">
        {sections.map((s, idx) => (
          <section key={s.id} className={`about-section ${idx % 2 === 0 ? "row" : "row reverse"}`}>
            <div className="about-image">
              <img src={s.img} alt={s.title} />
            </div>

            <div className="about-text">
              <h2>{s.title}</h2>
              {s.subtitle && <h3 className="subtitle">{s.subtitle}</h3>}
              <p>{s.text}</p>
            </div>
          </section>
        ))}
      </div>

      <div className="certificates">
        <h1>Certificates</h1>

        {/* استخدم المتغيرات المستوردة للـ images */}
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <img
            src={iso1}
            alt="ISO Certificate 1"
            style={{ width: 320, height: 200, objectFit: "none", borderRadius: 6 }}
          />
          <img
            src={iso2}
            alt="ISO Certificate 2"
            style={{ width: 320, height: 200, objectFit: "none", borderRadius: 6 }}
          />
        </div>
      </div>
    </div>
  );
}
