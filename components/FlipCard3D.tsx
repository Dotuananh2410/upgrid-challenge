"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Lesson } from "@/data/stages";

interface FlipCard3DProps {
  lesson: Lesson;
}

export default function FlipCard3D({ lesson }: FlipCard3DProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="w-full h-[190px] cursor-pointer perspective"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        className="relative w-full h-full transition-all duration-700 preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
      >
        {/* MẶT TRƯỚC (FRONT SIDE) */}
        <div className="absolute inset-0 w-full h-full backface-hidden bg-[#04162e]/90 border border-cyan-500/40 rounded-lg p-3 flex flex-col justify-between shadow-[inset_0_0_12px_rgba(0,240,255,0.15)] hover:border-cyan-400 hover:shadow-[0_0_15px_rgba(0,240,255,0.3)] transition-all">
          <div>
            <div className="flex justify-between items-center border-b border-cyan-500/20 pb-1.5 mb-2">
              <span className="text-cyan-400 font-mono text-[10px] uppercase tracking-wider">{lesson.subtitle}</span>
              <span className="text-[10px] text-amber-500 font-mono bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">0/4 XP</span>
            </div>
            
            {/* Vùng ảnh minh họa (Hỗ trợ chừa khoảng trống tải ảnh sau) */}
            <div className="w-full h-14 bg-slate-950/80 rounded border border-cyan-500/10 flex items-center justify-center text-2xl mb-2 overflow-hidden">
              <span className="animate-pulse opacity-85">{lesson.imagePlaceholder}</span>
            </div>

            <h3 className="text-cyan-200 font-semibold text-xs line-clamp-1 mb-0.5">{lesson.title}</h3>
            <p className="text-slate-400 text-[10px] line-clamp-2 leading-relaxed font-sans">{lesson.description}</p>
          </div>

          <div className="text-[9px] text-cyan-400/60 text-right font-mono">
            Click to inspect challenge ▼
          </div>
        </div>

        {/* MẶT SAU (BACK SIDE - CHALLENGE DETAIL) */}
        <div 
          className="absolute inset-0 w-full h-full backface-hidden bg-slate-950/95 border border-amber-500/50 rounded-lg p-3 flex flex-col justify-between shadow-[inset_0_0_12px_rgba(245,158,11,0.15)]"
          style={{ transform: "rotateY(180deg)" }}
        >
          <div>
            <div className="flex justify-between items-center border-b border-amber-500/30 pb-1.5 mb-2">
              <span className="text-amber-500 font-mono text-[10px] uppercase tracking-wider">HACKING MISSION {lesson.lessonNum}</span>
              <span className="text-amber-400 text-[10px] font-mono">CRITICAL</span>
            </div>
            <p className="text-amber-100 text-[10px] leading-relaxed font-mono line-clamp-5">
              {lesson.challengeDetail}
            </p>
          </div>
          <div className="text-[9px] text-amber-500/60 text-center font-mono animate-pulse">
            ▲ Click to return
          </div>
        </div>
      </motion.div>
    </div>
  );
}
