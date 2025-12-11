// src/components/ContactUs.js
import React, { useState } from "react";
import "../App.css";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaUser, FaRegComment } from "react-icons/fa";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Your message has been sent!");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">Contact Us</h1>
      <p className="contact-subtitle">
        If You Want Any Help, Please Feel Free To Contact Us.
      </p>

      {/* ===== Sales Administration ===== */}
      <div className="contact-card">
        <div className="contact-text">
          <h2>Sales Administration</h2>
          <p><FaMapMarkerAlt className="icon"/> No. 44 Nagaty Serag - Nasr City - Cairo</p>
          <p><FaEnvelope className="icon"/> info@ecai-eg.com</p>
          <p><FaPhone className="icon"/> 01282655586 / 02-26710745</p>
        </div>

        <div className="contact-map">
          <iframe
            title="Sales Administration Location"
            src="https://www.google.com/maps?q=No.%2044%20Nagaty%20Serag%20Nasr%20City%20Cairo&output=embed"
            width="100%"
            height="230"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* ===== Factory Management ===== */}
      <div className="contact-card">
        <div className="contact-text">
          <h2>Factory Management</h2>
          <p><FaMapMarkerAlt className="icon"/> No. 242 Industrial Zone No. 5 - Sadat City - Egypt</p>
          <p><FaEnvelope className="icon"/> info@ecai-eg.com</p>
          <p><FaPhone className="icon"/> 048-2657195</p>
        </div>

        <div className="contact-map">
          <iframe
            title="Factory Management Location"
            src="https://www.google.com/maps?q=No.%20242%20Industrial%20Zone%20No.%205%20Sadat%20City%20Egypt&output=embed"
            width="100%"
            height="230"
            style={{ border: 0, borderRadius: "8px" }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>

      {/* ===== Contact Form ===== */}
      <div className="contact-form-section">
        <h2>Send Us a Message</h2>
        <form onSubmit={handleSubmit} className="contact-form">
          <label>
            <FaUser className="input-icon"/> Name *
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
            />
          </label>
          <label>
            <FaEnvelope className="input-icon"/> Email *
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
            />
          </label>
          <label>
            <FaRegComment className="input-icon"/> Subject *
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Subject"
            />
          </label>
          <label>
            <FaRegComment className="input-icon"/> Message *
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={4}
            />
          </label>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}
