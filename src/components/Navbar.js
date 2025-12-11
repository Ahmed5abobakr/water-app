// src/components/Navbar.js
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import logo from "../assets/nav-logo.webp";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      {/* LEFT: Logo */}
      <Link to="/" className="nav-logo">
        <img src={logo} alt="Water Company" />
      </Link>

      {/* RIGHT: Links */}
      <div className={`nav-links ${open ? "open" : ""}`}>
        <Link to="/" onClick={() => setOpen(false)}>Home</Link>
        <Link to="/about-us" onClick={() => setOpen(false)}>About Us</Link>
        <Link to="/category" onClick={() => setOpen(false)}>Category</Link>
        <Link to="/jobs" onClick={() => setOpen(false)}>Jobs</Link>
        <Link to="/all-products" onClick={() => setOpen(false)}>All Products</Link>
        <Link to="/contact-us" onClick={() => setOpen(false)}>Contact Us</Link>
      </div>

      {/* HAMBURGER BUTTON */}
      <button className="nav-toggle" onClick={() => setOpen(!open)}>
        {open ? <FaTimes /> : <FaBars />}
      </button>
    </nav>
  );
}
