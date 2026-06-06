"use client";

import React from "react";

export default function BlackHole() {
  // 6 particles with different delays and starting angles
  const particles = [
    { delay: "0s", angle: 0 },
    { delay: "-1.33s", angle: 60 },
    { delay: "-2.66s", angle: 120 },
    { delay: "-4s", angle: 180 },
    { delay: "-5.33s", angle: 240 },
    { delay: "-6.66s", angle: 300 },
  ];

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
      {/* Event Horizon (Black Core) */}
      <div className="absolute w-[180px] h-[180px] rounded-full bg-black border border-cyan-500/30 shadow-[0_0_40px_rgba(0,240,255,0.4),0_0_80px_rgba(0,168,255,0.2)] z-10" />

      {/* Accretion Disk (Outer Swirling Ring) */}
      <div className="absolute w-[360px] h-[360px] rounded-full border-2 border-dashed border-cyan-400/20 animate-spin [animation-duration:12s]" />
      <div className="absolute w-[300px] h-[300px] rounded-full border border-dotted border-indigo-400/30 animate-spin [animation-duration:8s] reverse" />
      <div className="absolute w-[240px] h-[240px] rounded-full border border-cyan-500/20 animate-spin [animation-duration:15s]" />

      {/* Sucking Particles Vortex */}
      {particles.map((p, idx) => (
        <div
          key={idx}
          className="absolute w-[280px] h-[280px]"
          style={{ transform: `rotate(${p.angle}deg)` }}
        >
          <div
            className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full blur-[2px] animate-suck"
            style={{
              animationDelay: p.delay,
              transformOrigin: "center center",
            }}
          />
        </div>
      ))}

      {/* Accretion light flare */}
      <div className="absolute w-[280px] h-[280px] bg-cyan-500/5 rounded-full blur-[40px] animate-pulse" />
    </div>
  );
}
