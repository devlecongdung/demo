/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Process from "./components/Process";
import ConsoleShowcase from "./components/ConsoleShowcase";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { MessageSquare, Send, ChevronUp, Bot, ExternalLink } from "lucide-react";

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFloatWidget, setShowFloatWidget] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 selection:bg-emerald-500/20 selection:text-emerald-800 antialiased font-sans overflow-x-hidden">
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <Hero />

      {/* Services Grid Catalog */}
      <Services />

      {/* Interactive Terminal Demo */}
      <ConsoleShowcase />

      {/* Work Process Timeline */}
      <Process />

      {/* FAQ Section */}
      <FAQ />

      {/* Connection & Contact Channels */}
      <Contact />

      {/* Footer */}
      <Footer />

      {/* FLOATING ACTION ELEMENTS */}
      
      {/* Floating Contact Support Launcher */}
      <div className="fixed bottom-6 left-6 z-40 hidden sm:block">
        <div className="relative">
          {/* Main Toggle Button */}
          <button
            onClick={() => setShowFloatWidget(!showFloatWidget)}
            className="w-12 h-12 bg-emerald-600 hover:bg-emerald-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-emerald-600/20 hover:shadow-emerald-600/40 hover:scale-110 active:scale-95 transition-all duration-300 relative group"
            title="Liên hệ nhanh Enzo"
          >
            <Bot className={`w-5.5 h-5.5 transition-transform duration-500 ${showFloatWidget ? "rotate-180" : ""}`} />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border border-white animate-ping" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-rose-500 rounded-full border border-white" />
            
            {/* Tooltip hint */}
            <div className="absolute left-14 bg-white border border-slate-200 text-slate-700 text-[10px] font-mono font-bold uppercase tracking-wider py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-opacity duration-300 whitespace-nowrap shadow-md">
              Tư vấn miễn phí 💬
            </div>
          </button>

          {/* Expanded Floating Widget */}
          {showFloatWidget && (
            <div className="absolute bottom-16 left-0 w-64 bg-white border border-slate-200 rounded-2xl p-4 shadow-xl animate-in fade-in slide-in-from-bottom-5 duration-300">
              <div className="border-b border-slate-100 pb-3 mb-3">
                <h4 className="text-xs font-bold font-mono text-emerald-600 uppercase tracking-widest">Enzo Automation 🤖</h4>
                <p className="text-[10px] text-slate-500 mt-0.5">Không cọc - Hài lòng mới thanh toán</p>
              </div>
              <div className="space-y-2">
                <a
                  href="https://t.me/botenzo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-2 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/60 hover:border-emerald-500/25 transition-all group"
                >
                  <div className="p-1.5 bg-sky-500/10 rounded-lg group-hover:bg-sky-500/20">
                    <Send className="w-4 h-4 text-sky-500" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 font-mono">Telegram Chat</p>
                    <p className="text-[9px] text-slate-500">@botenzo</p>
                  </div>
                </a>

                <a
                  href="https://zalo.me/0399318119"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-3 p-2 rounded-xl bg-slate-50 hover:bg-emerald-50/70 border border-slate-200/60 hover:border-emerald-500/25 transition-all group"
                >
                  <div className="p-1.5 bg-emerald-500/10 rounded-lg group-hover:bg-emerald-500/20">
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 font-mono">Zalo Chat</p>
                    <p className="text-[9px] text-slate-500">0399 318 119</p>
                  </div>
                </a>

                <a
                  href="https://facebook.com/dev.enzo102"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-2 rounded-xl text-[10px] font-mono font-bold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors"
                >
                  <span>Facebook Profile</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-11 h-11 bg-white hover:bg-slate-50 text-slate-600 hover:text-emerald-600 rounded-full border border-slate-200 hover:border-emerald-500/30 flex items-center justify-center shadow-md hover:scale-110 active:scale-95 transition-all duration-300"
          title="Lên đầu trang"
        >
          <ChevronUp className="w-5 h-5" />
        </button>
      )}
    </div>
  );
}
