"use client";

import React, { useState, useEffect, useRef } from "react";

interface StageModel3DProps {
  stageId: string;
  stageTitle: string;
}

// 3D Domino Component with mathematically correct 3D cuboid faces
interface Domino3DProps {
  translate: string;
  rotate: string;
  color: "amber" | "cyan" | "rose";
  dotsTop: number;
  dotsBottom: number;
}

function Domino3D({ translate, rotate, color, dotsTop, dotsBottom }: Domino3DProps) {
  // Dimensions: width = 80px, height = 40px, depth = 12px
  const w = 80;
  const h = 40;
  const d = 12;

  const halfW = w / 2;  // 40
  const halfH = h / 2;  // 20
  const halfD = d / 2;  // 6

  let baseColor = "";
  let borderColor = "";
  let glowColor = "";

  if (color === "amber") {
    baseColor = "bg-amber-500/90";
    borderColor = "border-amber-400";
    glowColor = "shadow-[0_0_15px_rgba(245,158,11,0.5)]";
  } else if (color === "cyan") {
    baseColor = "bg-cyan-500/90";
    borderColor = "border-cyan-400";
    glowColor = "shadow-[0_0_15px_rgba(6,182,212,0.5)]";
  } else {
    baseColor = "bg-rose-500/90";
    borderColor = "border-rose-400";
    glowColor = "shadow-[0_0_15px_rgba(244,63,94,0.5)]";
  }

  const renderDots = (count: number) => {
    const dotEl = <div className="w-1.5 h-1.5 rounded-full bg-slate-950 shadow-[0_0_2px_rgba(0,0,0,0.6)]" />;
    switch (count) {
      case 1:
        return (
          <div className="w-full h-full flex items-center justify-center">
            {dotEl}
          </div>
        );
      case 2:
        return (
          <div className="w-full h-full flex justify-between p-1 flex-col">
            <div className="flex justify-start">{dotEl}</div>
            <div className="flex justify-end">{dotEl}</div>
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full flex justify-between p-1 flex-col">
            <div className="flex justify-start">{dotEl}</div>
            <div className="flex justify-center">{dotEl}</div>
            <div className="flex justify-end">{dotEl}</div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className="absolute w-[80px] h-[40px] preserve-3d"
      style={{ transform: `${translate} ${rotate}` }}
    >
      {/* FRONT FACE */}
      <div 
        className={`absolute inset-0 w-full h-full border ${borderColor} ${baseColor} ${glowColor} rounded flex items-center justify-center p-1 backface-hidden`}
        style={{ transform: `translateZ(${halfD}px)` }}
      >
        <div className="w-full h-full flex flex-col justify-between">
          <div className="flex-1 w-full">{renderDots(dotsTop)}</div>
          <div className="w-full h-[1px] bg-slate-950/20" />
          <div className="flex-1 w-full">{renderDots(dotsBottom)}</div>
        </div>
      </div>

      {/* BACK FACE */}
      <div 
        className={`absolute inset-0 w-full h-full border ${borderColor} ${baseColor} rounded backface-hidden`}
        style={{ transform: `rotateY(180deg) translateZ(${halfD}px)` }}
      >
        <div className="w-full h-full flex flex-col justify-between p-1">
          <div className="flex-1 w-full">{renderDots(dotsBottom)}</div>
          <div className="w-full h-[1px] bg-slate-950/20" />
          <div className="flex-1 w-full">{renderDots(dotsTop)}</div>
        </div>
      </div>

      {/* LEFT FACE */}
      <div 
        className={`absolute top-0 bottom-0 border-y border-l ${borderColor} ${baseColor} backface-hidden`}
        style={{ 
          width: `${d}px`, 
          left: `${halfW - halfD}px`,
          transform: `rotateY(-90deg) translateZ(${halfW}px)` 
        }}
      />

      {/* RIGHT FACE */}
      <div 
        className={`absolute top-0 bottom-0 border-y border-r ${borderColor} ${baseColor} backface-hidden`}
        style={{ 
          width: `${d}px`, 
          left: `${halfW - halfD}px`,
          transform: `rotateY(90deg) translateZ(${halfW}px)` 
        }}
      />

      {/* TOP FACE */}
      <div 
        className={`absolute left-0 right-0 border-x border-t ${borderColor} ${baseColor} backface-hidden`}
        style={{ 
          height: `${d}px`, 
          top: `${halfH - halfD}px`,
          transform: `rotateX(90deg) translateZ(${halfH}px)` 
        }}
      />

      {/* BOTTOM FACE */}
      <div 
        className={`absolute left-0 right-0 border-x border-b ${borderColor} ${baseColor} backface-hidden`}
        style={{ 
          height: `${d}px`, 
          top: `${halfH - halfD}px`,
          transform: `rotateX(-90deg) translateZ(${halfH}px)` 
        }}
      />
    </div>
  );
}

export default function StageModel3D({ stageId, stageTitle }: StageModel3DProps) {
  const [rotX, setRotX] = useState(15);
  const [rotY, setRotY] = useState(45);
  const [isDragging, setIsDragging] = useState(false);

  const dragStart = useRef({ x: 0, y: 0, rotX: 0, rotY: 0 });
  const requestRef = useRef<number | null>(null);
  const prevTimeRef = useRef<number | null>(null);

  // Auto-rotation animation loop
  useEffect(() => {
    const animate = (time: number) => {
      if (!isDragging) {
        if (prevTimeRef.current !== null) {
          const delta = time - prevTimeRef.current;
          setRotY((prev) => (prev + delta * 0.02) % 360);
          setRotX((prev) => 15 + 5 * Math.sin(time * 0.0015));
        }
      }
      prevTimeRef.current = time;
      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [isDragging]);

  // Pointer drag capture handlers
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rotX,
      rotY: rotY,
    };
    prevTimeRef.current = null;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;

    const deltaX = e.clientX - dragStart.current.x;
    const deltaY = e.clientY - dragStart.current.y;

    let nextRotY = dragStart.current.rotY + deltaX * 0.4;
    let nextRotX = dragStart.current.rotX - deltaY * 0.4;

    nextRotX = Math.max(-50, Math.min(50, nextRotX));

    setRotY(nextRotY);
    setRotX(nextRotX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.releasePointerCapture(e.pointerId);
    setIsDragging(false);
    prevTimeRef.current = performance.now();
  };

  // Helper for rendering Dice Dots (Stage 3)
  const renderDiceFace = (num: number) => {
    const dotClass = "w-3 h-3 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]";
    switch (num) {
      case 1:
        return (
          <div className="w-full h-full flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-rose-500 shadow-[0_0_10px_#f43f5e]" />
          </div>
        );
      case 2:
        return (
          <div className="w-full h-full flex justify-between p-4 flex-col">
            <div className={`${dotClass} self-start`} />
            <div className={`${dotClass} self-end`} />
          </div>
        );
      case 3:
        return (
          <div className="w-full h-full flex justify-between p-4 flex-col">
            <div className={`${dotClass} self-start`} />
            <div className={`${dotClass} self-center`} />
            <div className={`${dotClass} self-end`} />
          </div>
        );
      case 4:
        return (
          <div className="w-full h-full grid grid-cols-2 p-4 content-between justify-items-center">
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
          </div>
        );
      case 5:
        return (
          <div className="w-full h-full relative p-4">
            <div className={`${dotClass} absolute top-4 left-4`} />
            <div className={`${dotClass} absolute top-4 right-4`} />
            <div className={`${dotClass} absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2`} />
            <div className={`${dotClass} absolute bottom-4 left-4`} />
            <div className={`${dotClass} absolute bottom-4 right-4`} />
          </div>
        );
      case 6:
        return (
          <div className="w-full h-full grid grid-cols-2 p-4 content-between justify-items-center">
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
            <div className={dotClass} />
          </div>
        );
      default:
        return null;
    }
  };

  // Node coordinates for 12-vertex regular icosahedron (Stage 4)
  // Structured on 3 orthogonal golden rectangles with size 80px x 130px (half-values: 40px, 65px)
  const icosahedronNodes = [
    // Rectangle 1: XY plane
    { x: 40, y: 65, z: 0 },
    { x: -40, y: 65, z: 0 },
    { x: 40, y: -65, z: 0 },
    { x: -40, y: -65, z: 0 },

    // Rectangle 2: YZ plane
    { x: 0, y: 40, z: 65 },
    { x: 0, y: -40, z: 65 },
    { x: 0, y: 40, z: -65 },
    { x: 0, y: -40, z: -65 },

    // Rectangle 3: XZ plane
    { x: 65, y: 0, z: 40 },
    { x: -65, y: 0, z: 40 },
    { x: 65, y: 0, z: -40 },
    { x: -65, y: 0, z: -40 },
  ];

  return (
    <div className="relative w-full h-full flex flex-col justify-center items-center select-none">
      {/* 3D Scene viewport */}
      <div 
        className="w-[260px] h-[260px] flex items-center justify-center cursor-grab active:cursor-grabbing perspective"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
      >
        {/* Main 3D orientation container */}
        <div
          className="relative w-[180px] h-[180px] preserve-3d transition-transform duration-75"
          style={{
            transform: `rotateX(${rotX}deg) rotateY(${rotY}deg)`,
          }}
        >
          {/* ======================================================== */}
          {/* STAGE 1: 3D CYBERNETIC MECHANICAL BRAIN (NO BOX) */}
          {/* ======================================================== */}
          {stageId === "stage_1" && (
            <div className="absolute inset-0 flex items-center justify-center preserve-3d">
              {/* Longitudinal fissure / Corpus callosum center ring */}
              <div 
                className="absolute w-[110px] h-[80px] rounded-full border-2 border-indigo-500/40" 
                style={{ transform: "rotateY(90deg)" }} 
              />

              {/* Left Hemisphere Lobe (Pink neon wireframe tech loops) */}
              <div className="absolute preserve-3d" style={{ transform: "translateX(-15px)" }}>
                {/* Horizontal lobe circle */}
                <div className="absolute w-[95px] h-[70px] rounded-full border border-rose-500/20" style={{ transform: "rotateX(90deg)" }} />
                {/* Vertical lobe loops */}
                <div className="absolute w-[95px] h-[80px] rounded-full border-2 border-rose-400/50" style={{ transform: "rotateY(10deg)" }} />
                <div className="absolute w-[85px] h-[70px] rounded-full border border-rose-500/40" style={{ transform: "rotateY(30deg) translateZ(10px)" }} />
                <div className="absolute w-[65px] h-[55px] rounded-full border border-rose-500/30" style={{ transform: "rotateY(50deg) translateZ(20px)" }} />
              </div>

              {/* Right Hemisphere Lobe (Cyan neon wireframe tech loops) */}
              <div className="absolute preserve-3d" style={{ transform: "translateX(15px)" }}>
                {/* Horizontal lobe circle */}
                <div className="absolute w-[95px] h-[70px] rounded-full border border-cyan-500/20" style={{ transform: "rotateX(90deg)" }} />
                {/* Vertical lobe loops */}
                <div className="absolute w-[95px] h-[80px] rounded-full border-2 border-cyan-400/50" style={{ transform: "rotateY(-10deg)" }} />
                <div className="absolute w-[85px] h-[70px] rounded-full border border-cyan-500/40" style={{ transform: "rotateY(-30deg) translateZ(-10px)" }} />
                <div className="absolute w-[65px] h-[55px] rounded-full border border-cyan-500/30" style={{ transform: "rotateY(-50deg) translateZ(-20px)" }} />
              </div>

              {/* Glowing Synapses Nodes in 3D */}
              <div className="absolute w-2.5 h-2.5 rounded-full bg-rose-400 shadow-[0_0_10px_#f43f5e] border border-rose-300" style={{ transform: "translate3d(-28px, -20px, 25px)" }} />
              <div className="absolute w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] border border-cyan-300" style={{ transform: "translate3d(28px, -15px, -25px)" }} />
              <div className="absolute w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_#ec4899]" style={{ transform: "translate3d(-20px, 25px, -20px)" }} />
              <div className="absolute w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#67e8f9]" style={{ transform: "translate3d(20px, 20px, 20px)" }} />
              <div className="absolute w-3 h-3 rounded-full bg-indigo-400 shadow-[0_0_10px_#818cf8] border border-indigo-300 animate-pulse" style={{ transform: "translate3d(0px, -35px, 0px)" }} />

              {/* Central Microprocessor/Synaptic Logic Core */}
              <div 
                className="absolute w-8 h-8 bg-slate-950 border border-cyan-400/80 shadow-[0_0_15px_rgba(34,211,238,0.6)] rounded flex items-center justify-center text-[8px] font-mono font-bold text-cyan-400"
                style={{ transform: "translateZ(0px)" }}
              >
                LOGIC
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* STAGE 2: 3 REAL 3D DOMINOES WITH THICKNESS */}
          {/* ======================================================== */}
          {stageId === "stage_2" && (
            <div className="absolute inset-0 flex items-center justify-center preserve-3d">
              {/* Domino 1: Amber, stacked on the left-top-front */}
              <Domino3D 
                translate="translate3d(-20px, -20px, 30px)" 
                rotate="rotateX(10deg) rotateY(15deg)" 
                color="amber" 
                dotsTop={1} 
                dotsBottom={2} 
              />

              {/* Domino 2: Cyan, centered */}
              <Domino3D 
                translate="translate3d(0px, 0px, 0px)" 
                rotate="rotateY(-20deg) rotateZ(10deg)" 
                color="cyan" 
                dotsTop={2} 
                dotsBottom={2} 
              />

              {/* Domino 3: Rose, stacked on the right-bottom-back */}
              <Domino3D 
                translate="translate3d(20px, 20px, -30px)" 
                rotate="rotateX(-15deg) rotateY(25deg)" 
                color="rose" 
                dotsTop={3} 
                dotsBottom={3} 
              />
            </div>
          )}

          {/* ======================================================== */}
          {/* STAGE 3: SOLID 3D DICE */}
          {/* ======================================================== */}
          {stageId === "stage_3" && (
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130px] h-[130px] preserve-3d">
              {/* Face 1 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateY(0deg) translateZ(65px)" }}
              >
                {renderDiceFace(1)}
              </div>
              {/* Face 2 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateY(180deg) translateZ(65px)" }}
              >
                {renderDiceFace(2)}
              </div>
              {/* Face 3 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateY(90deg) translateZ(65px)" }}
              >
                {renderDiceFace(3)}
              </div>
              {/* Face 4 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateY(-90deg) translateZ(65px)" }}
              >
                {renderDiceFace(4)}
              </div>
              {/* Face 5 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateX(90deg) translateZ(65px)" }}
              >
                {renderDiceFace(5)}
              </div>
              {/* Face 6 */}
              <div 
                className="absolute inset-0 w-full h-full border-2 border-emerald-400/80 bg-emerald-950/95 shadow-[inset_0_0_15px_rgba(52,211,153,0.5)] rounded-xl backface-hidden"
                style={{ transform: "rotateX(-90deg) translateZ(65px)" }}
              >
                {renderDiceFace(6)}
              </div>
            </div>
          )}

          {/* ======================================================== */}
          {/* STAGE 4: TRUE 3D 12-VERTEX REGULAR ICOSAHEDRON POLYHEDRON */}
          {/* ======================================================== */}
          {stageId === "stage_4" && (
            <div className="absolute inset-0 flex items-center justify-center preserve-3d">
              {/* The 3 Intersecting Orthogonal Golden Rectangles forming the 12-vertex polyhedron frame */}
              {/* Rectangle 1: XY plane */}
              <div 
                className="absolute w-[80px] h-[130px] border-2 border-dashed border-cyan-400/40 bg-cyan-950/5 rounded shadow-[0_0_15px_rgba(34,211,238,0.2)] pointer-events-none"
                style={{ transform: "rotateZ(0deg)" }}
              />
              {/* Rectangle 2: YZ plane */}
              <div 
                className="absolute w-[80px] h-[130px] border-2 border-dashed border-cyan-400/40 bg-cyan-950/5 rounded shadow-[0_0_15px_rgba(34,211,238,0.2)] pointer-events-none"
                style={{ transform: "rotateY(90deg)" }}
              />
              {/* Rectangle 3: XZ plane */}
              <div 
                className="absolute w-[130px] h-[80px] border-2 border-dashed border-cyan-400/40 bg-cyan-950/5 rounded shadow-[0_0_15px_rgba(34,211,238,0.2)] pointer-events-none"
                style={{ transform: "rotateX(90deg)" }}
              />

              {/* Outer structural connector rings for aesthetics */}
              <div className="absolute w-[150px] h-[150px] rounded-full border border-dotted border-cyan-500/10 animate-spin [animation-duration:18s]" />

              {/* 12 Volumetric Nodes placed exactly at the 12 corners of the golden rectangles */}
              {icosahedronNodes.map((n, idx) => (
                <div
                  key={idx}
                  className="absolute w-4 h-4 rounded-full bg-[radial-gradient(circle_at_30%_30%,#22d3ee,#0891b2_60%,#083344)] border border-cyan-300 shadow-[0_0_12px_#22d3ee] flex items-center justify-center preserve-3d"
                  style={{
                    transform: `translate3d(${n.x}px, ${n.y}px, ${n.z}px)`,
                  }}
                >
                  <span className="text-[6px] font-mono text-cyan-950 font-black">{idx + 1}</span>
                </div>
              ))}

              {/* Core Light Hub */}
              <div className="absolute w-8 h-8 rounded-full bg-[radial-gradient(circle_at_30%_30%,#22d3ee,#0891b2_70%,#0f172a)] shadow-[0_0_25px_rgba(34,211,238,0.6)] border border-cyan-400/60 animate-pulse" />
            </div>
          )}

        </div>
      </div>
      
      {/* Help prompt */}
      <span className="text-[9px] text-cyan-400/60 font-mono mt-1 animate-pulse select-none">
        ◄ Hold & drag to spin stage holographic core ►
      </span>
    </div>
  );
}
