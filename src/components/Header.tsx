import React, { useState, useEffect } from "react";
import { Bot, Send, MessageSquare, Menu, X } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Dịch Vụ", href: "#dich-vu" },
    { name: "Ưu Điểm", href: "#demo-console" },
    { name: "Quy Trình", href: "#quy-trinh" },
    { name: "Liên Hệ", href: "#lien-he" },
    { name: "Câu Hỏi Thường Gặp", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2.5 group">
            <div className="relative p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 group-hover:border-emerald-500 group-hover:bg-emerald-500/20 transition-all duration-300">
              <Bot className="w-6 h-6 text-emerald-600 group-hover:scale-110 transition-transform duration-300" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            </div>
            <div>
              <span className="font-mono text-xl font-extrabold tracking-tight text-slate-900 flex items-center">
                ENZO<span className="text-emerald-500">.</span>AUTO
              </span>
              <p className="text-[10px] text-slate-500 font-mono tracking-widest -mt-1 uppercase font-bold">BOTS & TOOLS</p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-slate-600 hover:text-emerald-600 transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="https://t.me/botenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1 px-4 py-2 rounded-xl text-xs font-bold font-mono bg-slate-100 border border-slate-200 hover:border-emerald-400 text-slate-700 hover:text-emerald-600 transition-all duration-300"
            >
              <Send className="w-3.5 h-3.5 text-sky-500" />
              <span>Telegram</span>
            </a>
            <a
              href="#lien-he"
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs font-mono rounded-xl shadow-[0_4px_14px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_20px_rgba(16,185,129,0.35)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              Yêu Cầu Tool 🚀
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-slate-500 hover:text-emerald-600 hover:bg-slate-100 focus:outline-none transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl animate-in fade-in slide-in-from-top-5 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-bold text-slate-700 hover:text-emerald-600 hover:bg-slate-50 transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
            <a
              href="https://t.me/botenzo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-mono text-sm font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-600 transition-all"
            >
              <Send className="w-4 h-4 text-sky-500" />
              <span>Liên Hệ Telegram (@botenzo)</span>
            </a>
            <a
              href="https://zalo.me/0399318119"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-mono text-sm font-bold bg-slate-50 border border-slate-200 text-slate-700 hover:border-emerald-400 hover:text-emerald-600 transition-all"
            >
              <MessageSquare className="w-4 h-4 text-emerald-500" />
              <span>Liên Hệ Zalo (0399 318 119)</span>
            </a>
            <a
              href="#lien-he"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 px-4 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-mono text-sm rounded-xl text-center shadow-md transition-all"
            >
              <span>Yêu Cầu Làm Tool 🚀</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
