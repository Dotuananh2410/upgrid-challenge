"use client";

import React from "react";

export default function HUDBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020b18]">
      {/* Background Image overlay */}
      <div 
        className="absolute inset-0 opacity-[0.25] bg-cover bg-center bg-no-repeat mix-blend-screen"
        style={{
          backgroundImage: "url('/images/bg.jpg')"
        }}
      />

      {/* Hiệu ứng mạng lưới không gian (Tech Grid) */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, #00f0ff 1px, transparent 1px),
            linear-gradient(to bottom, #00f0ff 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px"
        }}
      />
      
      {/* Hiệu ứng tia quét ngang màn hình (Scanline/Glitch Effect) */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.03]" />
      
      {/* Điểm sáng Hologram trung tâm */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px]" />
    </div>
  );
}
