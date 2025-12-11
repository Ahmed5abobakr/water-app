import React from "react";
import Navbar from "./Navbar";

export default function Header() {
  return (
    <header style={{
      background: "#f7f7f7ff",
      borderBottom: "1px solid #eee",
      position: "sticky",
      top: 0,
      zIndex: 50
    }}>
      {/* Top small bar */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "6px 20px",
        background: 'rgb(255 255 255)'
      }}>
        <div style={{ color: "#000000aa", fontWeight: 700 }}>✉
Info@ecia-eg.com
☏
02-26710745</div>
        <div style={{ color: "#0c139eaa", fontSize: 14 }}><h2 class="social-icons">
  <span> </span>
  <span class="icon-facebook">
   <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
  <path d="M22.675 0h-21.35C.597 0 0 .597 0 1.325v21.351C0 23.403.597 24 
1.325 24H12.82v-9.294H9.692V11.41h3.128V8.708c0-3.1 1.893-4.788 
4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 
0-1.795.715-1.795 1.763v2.314h3.587l-.467 3.296h-3.12V24h6.116C23.403 
24 24 23.403 24 22.676V1.325C24 .597 23.403 0 22.675 0z"/>
</svg>

  </span>
  <span class="icon-linkedin">
   <svg width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 
0-2.136 1.445-2.136 2.939v5.667H9.352V9h3.414v1.561h.047c.476-.9 
1.637-1.852 3.366-1.852 3.598 0 4.266 2.368 4.266 
5.455v6.288zM5.337 7.433c-1.144 0-2.067-.927-2.067-2.067 0-1.141.923-2.066 
2.067-2.066 1.14 0 2.066.925 2.066 2.066 0 1.14-.926 2.067-2.066 
2.067zm1.777 13.019H3.559V9h3.555v11.452zM22.225 0H1.771C.792 0 
0 .774 0 1.729v20.542C0 23.227.792 24 1.771 
24h20.451C23.2 24 24 23.227 24 
22.271V1.729C24 .774 23.2 0 22.225 0z"/>
</svg>

  </span>
</h2>
</div>
      </div>

      {/* Navbar (existing component) */}
      <Navbar />
    </header>
  );
}
