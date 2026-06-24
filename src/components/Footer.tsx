import React from "react";
import { Bot, Send, Facebook, MessageSquare, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-200/80 pt-16 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-200">
          
          {/* Logo Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="flex items-center space-x-2.5">
              <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
                <Bot className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                <span className="font-mono text-xl font-extrabold tracking-tight text-slate-900">
                  ENZO<span className="text-emerald-500">.</span>AUTO
                </span>
                <p className="text-[10px] text-slate-400 font-mono tracking-widest -mt-1 uppercase">BOTS & TOOLS</p>
              </div>
            </a>
            <p className="text-xs sm:text-sm text-slate-600 max-w-sm leading-relaxed">
              Phát triển phần mềm, bot tự động hóa, cào dữ liệu và các giải pháp MMO tối ưu hóa hiệu năng cao. Hỗ trợ 24/7 uy tín hàng đầu, không nhận cọc trước.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase">DANH MỤC</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#dich-vu" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Dịch vụ lập trình
                </a>
              </li>
              <li>
                <a href="#demo-console" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Demo trực quan
                </a>
              </li>
              <li>
                <a href="#quy-trinh" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Quy trình làm việc
                </a>
              </li>
              <li>
                <a href="#lien-he" className="text-slate-600 hover:text-emerald-600 transition-colors">
                  Gửi yêu cầu làm tool
                </a>
              </li>
            </ul>
          </div>

          {/* Core Support Guarantee */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold font-mono tracking-widest text-slate-400 uppercase">CAM KẾT DỊCH VỤ</h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <li className="flex items-center space-x-2">
                <span className="text-emerald-600 font-bold">✔</span>
                <span>Không nhận đặt cọc trước (Làm xong mới trả)</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-emerald-600 font-bold">✔</span>
                <span>Bảo hành lỗi trọn đời phần mềm</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-emerald-600 font-bold">✔</span>
                <span>Hỗ trợ cấu hình, nâng cấp tận tình 24/7</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500">
          <div>
            <p>&copy; {currentYear} ENZO AUTO. All Rights Reserved.</p>
          </div>
          <div className="flex items-center space-x-1">
            <span>Thiết kế bởi</span>
            <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
            <span className="text-slate-700 font-bold">Enzo Team</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
