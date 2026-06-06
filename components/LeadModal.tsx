"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LeadModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function LeadModal({ isOpen, onClose }: LeadModalProps) {
  const [formData, setFormData] = useState({ parentName: "", phone: "", email: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");

    // Giả lập kết nối Supabase và trigger webhook n8n
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="w-full max-w-md bg-[#04162e]/95 border-2 border-cyan-500 rounded-lg p-6 relative shadow-[0_0_30px_rgba(0,240,255,0.4)]"
          >
            {/* Góc cắt trang trí Sci-fi */}
            <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500 pointer-events-none" />
            
            <h3 className="text-cyan-400 font-mono text-lg font-bold tracking-widest uppercase border-b border-cyan-500/30 pb-3 mb-4">
              ACCESS PORTAL // ĐĂNG KÝ
            </h3>

            {status !== "success" ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-cyan-300 font-mono text-xs uppercase mb-1">Tên Phụ Huynh</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="Nhập họ và tên..."
                    className="w-full bg-slate-950/80 border border-cyan-500/40 rounded px-3 py-2 text-cyan-200 text-sm focus:outline-none focus:border-cyan-400"
                    value={formData.parentName}
                    onChange={(e) => setFormData({...formData, parentName: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-cyan-300 font-mono text-xs uppercase mb-1">Số Điện Thoại</label>
                  <input 
                    type="tel" 
                    required 
                    placeholder="Nhập số điện thoại liên lạc..."
                    className="w-full bg-slate-950/80 border border-cyan-500/40 rounded px-3 py-2 text-cyan-200 text-sm focus:outline-none focus:border-cyan-400"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-cyan-300 font-mono text-xs uppercase mb-1">Địa Chỉ Email</label>
                  <input 
                    type="email" 
                    required 
                    placeholder="Nhập email nhận đề thi thử thách..."
                    className="w-full bg-slate-950/80 border border-cyan-500/40 rounded px-3 py-2 text-cyan-200 text-sm focus:outline-none focus:border-cyan-400"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <button 
                    type="button" 
                    onClick={onClose}
                    className="flex-1 bg-slate-900 hover:bg-slate-850 border border-slate-700 text-slate-400 font-mono py-2 rounded text-sm uppercase"
                  >
                    Bỏ qua
                  </button>
                  <button 
                    type="submit" 
                    disabled={status === "submitting"}
                    className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-mono font-bold py-2 rounded text-sm uppercase shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all"
                  >
                    {status === "submitting" ? "CONNECTING..." : "SUBMIT"}
                  </button>
                </div>
              </form>
            ) : (
              <div className="text-center py-8">
                <div className="text-emerald-400 text-5xl mb-4">✓</div>
                <h4 className="text-emerald-400 font-mono font-bold text-lg uppercase mb-2">Tín hiệu kết nối thành công!</h4>
                <p className="text-cyan-200/80 text-xs leading-relaxed max-w-sm mx-auto font-sans">
                  Hệ thống đang đồng bộ hóa dữ liệu. Đề đánh giá năng lực tư duy toán rời rạc sẽ gửi đến email của bạn trong giây lát.
                </p>
                <button 
                  onClick={onClose}
                  className="mt-6 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-mono font-bold px-6 py-2 rounded text-xs uppercase"
                >
                  Đóng thiết bị kết nối
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
