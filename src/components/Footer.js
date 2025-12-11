// src/components/Footer.js
import React, { useEffect, useRef } from "react";
import "../App.css";
import footer1 from "../assets/about-5.webp";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaHome, FaThList, FaBoxOpen, FaInfoCircle, FaRegPaperPlane } from "react-icons/fa";



export default function Footer() {
  const footerRef = useRef(null);

  useEffect(() => {
    if (!footerRef.current) return;

    const container = footerRef.current;
    // كل العناصر اللي عايزين نظهرها عند الظهور
    const items = container.querySelectorAll(".reveal");
    items.forEach((el, i) => {
      el.dataset.index = i;
    });

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const idx = Number(el.dataset.index || 0);
            // تأخير متدرج لطيف
            el.style.transitionDelay = `${idx * 120}ms`;
            el.classList.add("section-visible");
            obs.unobserve(el); // لو عايز يظهر مرة واحدة فقط
          }
        });
      },
      { root: null, rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );

    items.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <footer className="footer-wrapper">
      <section
        className="footer-section1"
        style={{ backgroundImage: `url(${footer1})`, backgroundSize: "cover" }}
        ref={footerRef}
      >
        <div className="footer-overlay">
          <h3 className="reveal footer-title">Contact Us</h3>

          {/* FIRST ROW: map + form */}
          <div className="contact-row">
            <div className="map-frame reveal">
              <iframe
                title="company-location"
                width="100%"
                height="100%"
                frameBorder="0"
                style={{ border: 0, minHeight: 220 }}
                loading="lazy"
                allowFullScreen
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3453.175!2d31.2357!3d30.0444!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzDCsDAyJzQwLjAiTiAzMcKwMTQnMDguMiJF!5e0!3m2!1sen!2seg!4v1700000000000"
              />
            </div>

            <form className="footer-form reveal" onSubmit={(e) => e.preventDefault()}>
              <input type="text" placeholder="Name *" />
              <input type="email" placeholder="Email *" />
              <input type="text" placeholder="Subject *" />
              <textarea placeholder="Comment or Message *" rows="4"></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>

          {/* SECOND ROW: info columns */}
          <div className="info-row">
            <div className="footer-info reveal">
              <h4>Factory Management</h4>
              <p> <FaMapMarkerAlt /> No. 242 Industrial Zone No. 5 - Sadat City - Egypt</p>
              <p> <FaEnvelope /> Email: info@ecai-eg.com</p>
              <p> <FaPhone /> Phone: 48-2657195</p>
            </div>

            <div className="footer-info reveal">
              <h4>Sales Administration</h4>
              <p> <FaMapMarkerAlt /> No. 44 Nagaty Serag - Nasr City - Cairo</p>
              <p> <FaEnvelope /> Email: info@ecai-eg.com</p>
              <p> <FaPhone /> Phone: 01282655586 / 02-26710745</p>
            </div>
          </div>

          {/* small footer utilities (links / newsletter) */}
          <div className="lower-row">
            <div className="footer-section small-links reveal">
              <h3>Company</h3>
              <ul>
                <li> <FaHome /> Home</li>
                <li> <FaThList /> Category</li>
                <li> <FaBoxOpen /> All Products</li>
              </ul>
            </div>

            <div className="footer-section useful-links reveal">
              <h3>Useful Links</h3>
              <ul>
                <li> <FaPhone /> Contact Us</li>
                <li> <FaInfoCircle /> About Us</li>
                <li> <FaInfoCircle /> Policy</li>
              </ul>
            </div>

            <div className="footer-section newsletter reveal">
              <h3> <FaRegPaperPlane /> Subscribe Now</h3>
              <p>Enter your email to get updates</p>
              <div className="subscribe-box">
                <input type="email" placeholder="Your email" />
                <button>Send</button>
              </div>
            </div>
          </div>

          <div className="footer-copy">© {new Date().getFullYear()} Engineering Company Advanced Industries. All rights reserved.</div>
        </div>
      </section>
    </footer>
  );
}
