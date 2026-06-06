"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import HUDBackground from "@/components/HUDBackground";
import FlipCard3D from "@/components/FlipCard3D";
import LeadModal from "@/components/LeadModal";
import BlackHole from "@/components/BlackHole";
import StageModel3D from "@/components/StageModel3D";
import { STAGES_DATA, Stage } from "@/data/stages";

interface StageMetadata {
  objectiveTitle: string;
  objectiveSubtitle: string;
  objectiveDesc: string;
  achievementTitle: string;
  achievementXp: string;
  achievementIcon: string;
}

const STAGE_METADATA: Record<string, StageMetadata> = {
  stage_1: {
    objectiveTitle: "NỀN TẢNG LOGIC &",
    objectiveSubtitle: "NGHỆ THUẬT ĐẾM!",
    objectiveDesc: "Đập tan tư duy lối mòn, rèn luyện tư duy phân loại và nguyên lý lập luận.",
    achievementTitle: "Venn & Logic Master!",
    achievementXp: "XP +100 Received",
    achievementIcon: "🧠"
  },
  stage_2: {
    objectiveTitle: "BÀI TOÁN KHÔNG GIAN",
    objectiveSubtitle: "& BÀI TOÁN CỜ!",
    objectiveDesc: "Tư duy hình học tổ hợp, khả năng quan sát không gian và xử lý bài toán trạng thái.",
    achievementTitle: "Chessboard Hero!",
    achievementXp: "XP +100 Received",
    achievementIcon: "♟️"
  },
  stage_3: {
    objectiveTitle: "TRÒ CHƠI TOÁN HỌC",
    objectiveSubtitle: "(GAME THEORY)!",
    objectiveDesc: "Chuyển hóa toán học thành trò chơi đối kháng, rèn luyện tư duy tìm chiến thuật chiến thắng (Winning Strategy).",
    achievementTitle: "Minimax Strategist!",
    achievementXp: "XP +100 Received",
    achievementIcon: "🎮"
  },
  stage_4: {
    objectiveTitle: "LÝ THUYẾT ĐỒ THỊ &",
    objectiveSubtitle: "THỬ THÁCH TỔNG HỢP!",
    objectiveDesc: "Bước đầu làm quen với tối ưu hóa mạng lưới, ứng dụng thực tiễn lớn và tư duy dự án.",
    achievementTitle: "Diamond Collector!",
    achievementXp: "XP +100 Received",
    achievementIcon: "💎"
  }
};

export default function DiscreteMathChallenge() {
  const [stages, setStages] = useState<Stage[]>(STAGES_DATA);
  const [selectedStage, setSelectedStage] = useState<Stage>(
    STAGES_DATA.find((s) => s.id === "stage_1") || STAGES_DATA[0]
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleStageChange = (stageId: string) => {
    const targetStage = stages.find((s) => s.id === stageId);
    if (targetStage) {
      if (targetStage.lessons.length > 0) {
        setSelectedStage(targetStage);
      } else {
        alert("Nhiệm vụ tại Chặng này hiện đang được giải mã, vui lòng quay lại sau!");
      }
    }
  };

  const meta = STAGE_METADATA[selectedStage.id] || STAGE_METADATA.stage_1;

  return (
    <main className="relative h-screen max-h-screen text-slate-100 flex flex-col justify-between overflow-hidden p-4 md:p-5 select-none">
      {/* Dynamic Grid Background */}
      <HUDBackground />

      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col justify-between h-full gap-3 md:gap-4">
        {/* HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-cyan-500/30 pb-2 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-cyan-500/20 rounded flex items-center justify-center border border-cyan-400">
              <span className="text-cyan-400 font-black text-lg">UG</span>
            </div>
            <div>
              <h1 className="text-lg font-bold font-mono tracking-wider text-cyan-400 leading-none">UPGRID</h1>
              <p className="text-[9px] text-cyan-500/70 font-mono tracking-widest mt-0.5">DISCRETE MATH CHALLENGE</p>
            </div>
          </div>
          <div className="mt-1 md:mt-0 font-mono text-[10px] bg-slate-900 px-2.5 py-1 rounded border border-cyan-500/30 text-cyan-300">
            SYSTEM STATUS: <span className="text-emerald-400 animate-pulse">ONLINE</span>
          </div>
        </header>

        {/* MAIN HUD LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch flex-1 min-h-0">
          
          {/* LEFT COLUMN: Mục Tiêu & Achievements */}
          <div className="lg:col-span-3 flex flex-col justify-between gap-3 bg-[#04162e]/70 border border-cyan-500/30 rounded-lg p-4 shadow-[inset_0_0_15px_rgba(0,240,255,0.05)]">
            <motion.div
              key={selectedStage.id + "-meta"}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <span className="text-amber-500 text-[10px] font-mono tracking-wider uppercase">Mục Tiêu</span>
              <h2 className="text-base font-bold text-cyan-300 mt-1 font-sans leading-tight">
                {meta.objectiveTitle} <br />
                <span className="text-amber-400 text-xs font-mono">{meta.objectiveSubtitle}</span>
              </h2>
              <p className="text-slate-400 text-[11px] mt-2 leading-relaxed font-sans line-clamp-4">
                {meta.objectiveDesc}
              </p>
            </motion.div>

            <motion.div 
              key={selectedStage.id + "-achieve"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="border-t border-cyan-500/20 pt-3 flex-shrink-0"
            >
              <span className="text-cyan-400 text-[9px] font-mono block mb-1.5">PLAYER ACHIEVED:</span>
              <div className="bg-slate-950/80 border border-emerald-500/30 p-2 rounded flex items-center gap-2.5">
                <span className="text-emerald-400 text-lg flex-shrink-0">{meta.achievementIcon}</span>
                <div className="min-w-0">
                  <h4 className="text-emerald-400 text-[11px] font-mono font-bold truncate">{meta.achievementTitle}</h4>
                  <p className="text-[9px] text-slate-400 truncate">{meta.achievementXp}</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* CENTER COLUMN: Black Hole Vortex & 3D Rotating Holocron */}
          <div className="lg:col-span-6 relative flex flex-col justify-center items-center overflow-hidden rounded-lg bg-gradient-to-b from-cyan-950/20 to-slate-950/50 border border-cyan-500/20 h-full min-h-0">
            {/* Black Hole Vortex Background */}
            <BlackHole />

            {/* Draggable 3D Data Holocron */}
            <div className="relative z-10 w-full h-[220px] flex items-center justify-center">
              <motion.div
                key={selectedStage.id + "-3d"}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.4 }}
                className="w-full h-full"
              >
                <StageModel3D stageTitle={selectedStage.title} stageId={selectedStage.id} />
              </motion.div>
            </div>

            {/* Tiêu đề chặng hiện tại */}
            <div className="absolute bottom-3 left-4 right-4 text-center z-20">
              <motion.span 
                key={selectedStage.id + "-title"}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block bg-cyan-950/90 text-cyan-300 border border-cyan-400/40 px-3 py-0.5 rounded text-[10px] font-mono tracking-widest uppercase shadow-[0_0_10px_rgba(0,240,255,0.1)]"
              >
                {selectedStage.title}
              </motion.span>
            </div>
          </div>

          {/* RIGHT COLUMN: Hệ thống kiểm soát Game 4 Chặng */}
          <div className="lg:col-span-3 bg-[#04162e]/70 border border-cyan-500/30 rounded-lg p-4 flex flex-col justify-between shadow-[inset_0_0_15px_rgba(0,240,255,0.05)]">
            <div>
              <span className="text-amber-500 text-[10px] font-mono tracking-wider uppercase block mb-2">Game of 4 Stages</span>
              <div className="grid grid-cols-2 gap-2.5">
                {stages.map((stage, idx) => {
                  const isAvailable = stage.lessons.length > 0;
                  return (
                    <button
                      key={stage.id}
                      onClick={() => handleStageChange(stage.id)}
                      className={`relative p-2.5 rounded text-left flex flex-col justify-between h-[68px] border transition-all ${
                        selectedStage.id === stage.id
                          ? "bg-cyan-500/20 border-cyan-400 shadow-[0_0_8px_rgba(0,240,255,0.2)]"
                          : isAvailable
                          ? "bg-slate-900 border-slate-700 hover:border-cyan-500/50"
                          : "bg-slate-950/80 border-slate-900 opacity-50 cursor-not-allowed"
                      }`}
                    >
                      <span className="text-[9px] font-mono text-slate-400 uppercase">Stage {idx + 1}</span>
                      <span className="text-[10px] font-bold font-mono text-cyan-300 leading-none">
                        {selectedStage.id === stage.id ? "ACTIVE" : isAvailable ? "READY" : "LOCKED"}
                      </span>
                      {/* Biểu tượng trạng thái bảo mật */}
                      <span className="absolute bottom-1.5 right-1.5 text-[10px]">
                        {selectedStage.id === stage.id ? "🔓" : isAvailable ? "🔑" : "🔒"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-cyan-500/20 pt-3 flex-shrink-0">
              <span className="text-cyan-500/70 text-[8px] font-mono block leading-normal">
                * Hoàn thành các nhiệm vụ của từng chặng để mở khóa hành trình tiếp theo.
              </span>
            </div>
          </div>

        </div>

        {/* LOWER SECTION: 4 Thẻ Bài Học của Chặng được chọn */}
        <section className="border-t border-cyan-500/20 pt-3 flex-shrink-0">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 md:gap-4 mb-3">
            {/* Title - Left */}
            <h3 className="text-xs font-mono tracking-wider text-cyan-400 uppercase text-center md:text-left">
              Danh sách bài học của chặng
            </h3>

            {/* Centered Register Action Button */}
            <button 
              onClick={() => setIsModalOpen(true)}
              className="w-full md:w-auto bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-mono font-black px-10 py-2 rounded text-[11px] tracking-widest uppercase shadow-[0_0_15px_rgba(245,158,11,0.4)] transition-all hover:scale-[1.02] active:scale-[0.98] z-10 leading-none"
            >
              START MISSION // ĐĂNG KÝ NGAY
            </button>

            {/* Description - Right */}
            <span className="text-[10px] text-slate-400 font-mono text-center md:text-right">
              Click vào thẻ để xem đề thi thử thách
            </span>
          </div>

          <motion.div 
            key={selectedStage.id + "-lessons"}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {selectedStage.lessons.map((lesson) => (
              <FlipCard3D key={lesson.id} lesson={lesson} />
            ))}
          </motion.div>
        </section>

        {/* FOOTER BAR (HUD CONTROLLERS) */}
        <footer className="border-t border-cyan-500/30 pt-2.5 pb-1.5 flex flex-col md:flex-row justify-between items-center gap-3 bg-[#020b18]/60 px-4 rounded-lg flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="font-mono text-[10px]">
              <span className="text-slate-400">UPGRID COINS:</span> <span className="text-amber-400 font-bold">1,250 🪙</span>
            </div>
            <div className="w-px h-3.5 bg-cyan-500/20" />
            <div className="text-[10px] text-slate-400 font-sans">
              Học viên trước đạt: <span className="text-emerald-400 font-mono">XP +100</span>
            </div>
          </div>
        </footer>
      </div>

      {/* Đăng Ký Modal */}
      <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </main>
  );
}
