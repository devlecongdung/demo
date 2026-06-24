import React from "react";
import { motion } from "motion/react";
import { Sparkles, ShieldAlert, Send, Facebook, MessageSquare, ArrowRight, Bot, Cpu, Zap, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center justify-center bg-white overflow-hidden">
      {/* Light aesthetic grids in background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] opacity-80" />
      
      {/* Decorative light radial ambient lights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="text-center max-w-4xl mx-auto">
          
          {/* Animated Tech Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-bold font-mono tracking-wide mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin text-emerald-500" style={{ animationDuration: "3s" }} />
            <span>UY TÍN - CHẤT LƯỢNG - KHÔNG CỌC TRƯỚC</span>
          </motion.div>

          {/* Main Hero Header */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight"
          >
            💡 Nhận Làm <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 font-black">Tool - Bot</span>
            <br />
            Tự Động Hóa <span className="inline-flex items-baseline">🤖</span>
          </motion.h1>

          {/* Subtitle / Core MMO Info */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-600 font-medium mb-8 max-w-2xl mx-auto"
          >
            🚀 <span className="text-emerald-600 font-bold">Phát Triển Theo Yêu Cầu</span>, Hỗ Trợ <span className="text-teal-600 font-bold underline decoration-teal-500/50 underline-offset-4">MMO</span> Tối Ưu Năng Suất 💻
          </motion.p>

          {/* NO DEPOSIT HUGE TRUST CARD */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, damping: 15, delay: 0.3 }}
            className="mb-10 max-w-lg mx-auto"
          >
            <div className="relative group p-1 rounded-2xl bg-gradient-to-r from-red-500/10 via-emerald-500/20 to-red-500/10 shadow-sm">
              <div className="relative bg-slate-50 border border-slate-200/80 rounded-xl p-5 text-center flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4">
                <div className="p-3 rounded-full bg-rose-50 border border-rose-100 text-rose-500 shrink-0">
                  <ShieldAlert className="w-8 h-8 animate-pulse" />
                </div>
                <div className="text-left">
                  <h3 className="text-base font-bold text-slate-900 flex items-center">
                    ❌ KHÔNG CẦN ĐẶT CỌC TRƯỚC
                  </h3>
                  <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                    💸 <span className="text-emerald-600 font-bold font-mono">Làm Xong Nghiệm Thu Mới Thanh Toán</span>. Hoàn toàn tin cậy, không lo lắng rủi ro tiền cọc!
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* INBOX NOW & SOCIALS */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col items-center justify-center space-y-5"
          >
            {/* Main CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md">
              <a
                href="#lien-he"
                className="w-full sm:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-base font-mono rounded-xl shadow-[0_4px_14px_rgba(16,185,129,0.35)] hover:shadow-[0_4px_22px_rgba(16,185,129,0.5)] transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 text-center flex items-center justify-center space-x-2.5 group"
              >
                <span>👉 Inbox ngay! 📩</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#lien-he"
                className="w-full sm:w-auto px-6 py-4 bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 font-bold font-mono text-sm rounded-xl transition-all duration-200 text-center"
              >
                Tư Vấn Miễn Phí 💬
              </a>
            </div>

            {/* Micro Social Badge Links */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-4 text-xs font-mono text-slate-500">
              <span className="mr-1">Kênh liên hệ nhanh:</span>
              <a
                href="https://facebook.com/dev.enzo102"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-colors shadow-sm"
              >
                <Facebook className="w-3.5 h-3.5 text-blue-600" />
                <span>@dev.enzo102</span>
              </a>
              <a
                href="https://t.me/botenzo"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-sky-300 hover:text-sky-600 transition-colors shadow-sm"
              >
                <Send className="w-3.5 h-3.5 text-sky-500" />
                <span>@botenzo</span>
              </a>
              <a
                href="https://zalo.me/0399318119"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-slate-50 border border-slate-200 hover:border-emerald-300 hover:text-emerald-600 transition-colors shadow-sm"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                <span>0399 318 119</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Floating tech metrics card to build confidence */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-20 max-w-5xl mx-auto">
          {[
            { label: "Bàn Giao", value: "KHÔNG CẦN CỌC" },
            { label: "Bảo Hành", value: "TRỌN ĐỜI 24/7" },
            { label: "Hỗ Trợ", value: "MMO TOÀN DIỆN" },
            { label: "Thời Gian", value: "1 - 3 NGÀY XONG" },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 text-center hover:border-emerald-500/50 hover:shadow-sm transition-all duration-300"
            >
              <p className="text-xs font-bold font-mono text-slate-400 uppercase tracking-widest">{item.label}</p>
              <p className="text-base sm:text-lg font-black text-emerald-600 font-mono mt-1">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
