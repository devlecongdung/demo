import React, { useState } from "react";
import { Cpu, Bot, Chrome, Zap, Database, Layers, CheckCircle2, ChevronRight } from "lucide-react";

export default function Services() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "Tất Cả Dịch Vụ" },
    { id: "mmo", name: "Hỗ Trợ MMO" },
    { id: "bot", name: "Bot & Tự Động Hóa" },
    { id: "data", name: "Cào Dữ Liệu" },
  ];

  const services = [
    {
      id: "mmo-reg",
      category: "mmo",
      title: "Auto Reg & Nuôi Tài Khoản",
      icon: <Layers className="w-6 h-6 text-emerald-600" />,
      description: "Tạo tài khoản hàng loạt tự động, bypass bảo mật, đổi thông tin thiết bị, đổi Proxy liên tục. Tự động tương tác, nuôi nick cho Facebook, Gmail, TikTok, Shopee, Telegram, v.v.",
      features: ["Đổi IP (Dcom, Proxy, Tinsoft, TM)", "Giải mã OTP & Giải Captcha tự động", "Giả lập vân tay trình duyệt (Canvas, WebGL)", "Chạy đa luồng (Multi-threading) cực nhanh"],
      popular: true,
    },
    {
      id: "social-bot",
      category: "bot",
      title: "Bot Social (Zalo, Tele, FB)",
      icon: <Bot className="w-6 h-6 text-sky-600" />,
      description: "Bot gửi tin nhắn quảng cáo tự động vào group, trực page chăm sóc khách hàng 24/7, bot kéo member Telegram, clone group đối thủ, hoặc bot thống kê và quản lý nhóm kinh doanh.",
      features: ["Tự động spam/gửi tin hàng loạt", "Clone group/kéo thành viên tự động", "Bot phản hồi theo từ khóa nhanh", "Quản lý tập trung hàng trăm tài khoản"],
      popular: false,
    },
    {
      id: "crawler-data",
      category: "data",
      title: "Cào Dữ Liệu (Web Scraper)",
      icon: <Database className="w-6 h-6 text-amber-600" />,
      description: "Quét dữ liệu thông tin sản phẩm, giá cả, thông tin người bán từ các sàn TMĐT (Shopee, Lazada, TikTok Shop, Amazon) hoặc dữ liệu từ mạng xã hội. Xuất file Excel chuẩn hóa tức thì.",
      features: ["Vượt Cloudflare, Cloudfront bảo mật", "Tải ảnh sản phẩm chất lượng cao tự động", "Theo dõi biến động giá của đối thủ", "Cấu trúc dữ liệu đầu ra Excel/JSON gọn gàng"],
      popular: true,
    },
    {
      id: "chrome-ext",
      category: "bot",
      title: "Chrome Extension Custom",
      icon: <Chrome className="w-6 h-6 text-rose-600" />,
      description: "Tiện ích mở rộng trực tiếp trên trình duyệt Chrome, Cốc Cốc. Auto click, auto điền biểu mẫu, lấy cookie hàng loạt, hỗ trợ thao tác nhanh không cần mở phần mềm ngoài.",
      features: ["Chạy ngầm gọn nhẹ, không tốn RAM", "Giao diện tích hợp ngay trên Web", "Auto lấy token/cookie tài khoản", "Bản quyền trọn đời, dễ dàng nâng cấp"],
      popular: false,
    },
    {
      id: "desktop-app",
      category: "bot",
      title: "Phần Mềm Giả Lập Desktop",
      icon: <Cpu className="w-6 h-6 text-violet-600" />,
      description: "Phần mềm dạng GUI cài đặt trên máy tính (C#, Python, Node.js). Giả lập click chuột, bàn phím, điều khiển LDPlayer/NoxPlayer tự động cày game, cày view, tương tác app.",
      features: ["Điều khiển cùng lúc hàng trăm giả lập", "Giao diện đồ họa (GUI) dễ dùng", "Log trạng thái chi tiết cho từng máy", "Hạn chế tối đa phát hiện giả lập"],
      popular: false,
    },
    {
      id: "api-integrate",
      category: "mmo",
      title: "Tích Hợp API Hệ Thống",
      icon: <Zap className="w-6 h-6 text-pink-600" />,
      description: "Kết nối tool của bạn với tất cả các bên thứ 3: hệ thống OTP SMS giá rẻ, dịch vụ giải Captcha (2captcha, 1stcaptcha), webhook Telegram báo cáo doanh thu, Google Sheets đồng bộ realtime.",
      features: ["Webhook báo cáo tin nhắn Realtime", "Đọc/Ghi Google Sheets tốc độ cao", "Giải captcha hình ảnh/audio/recaptcha", "Xử lý lỗi API thông minh, tự động thử lại"],
      popular: false,
    },
  ];

  const filteredServices = activeCategory === "all" 
    ? services 
    : services.filter(s => s.category === activeCategory);

  return (
    <section id="dich-vu" className="py-24 bg-slate-50 relative">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">DANH MỤC DỊCH VỤ</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
            Giải Pháp Lập Trình Cho Mọi Ý Tưởng Automation
          </p>
          <p className="text-slate-600 mt-4 text-base">
            Enzo chuyên cung cấp các giải pháp tự động hóa giúp giảm 95% thời gian thao tác tay, tăng quy mô (scale) chiến dịch MMO và kinh doanh trực tuyến một cách tối đa.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 font-mono shadow-sm ${
                activeCategory === cat.id
                  ? "bg-emerald-600 text-white shadow-[0_4px_12px_rgba(16,185,129,0.25)]"
                  : "bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-950"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className={`relative bg-white border rounded-2xl p-6 flex flex-col justify-between group hover:-translate-y-1 hover:shadow-md transition-all duration-300 ${
                service.popular
                  ? "border-emerald-500/30 shadow-[0_4px_20px_rgba(16,185,129,0.05)]"
                  : "border-slate-200/80 hover:border-slate-300"
              }`}
            >
              {service.popular && (
                <div className="absolute top-0 right-6 -translate-y-1/2 bg-emerald-100 text-emerald-800 border border-emerald-200 text-[10px] font-black font-mono tracking-widest uppercase py-1 px-3 rounded-full shadow-sm">
                  Phổ Biến 🔥
                </div>
              )}

              <div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 w-fit mb-5 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>

                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-emerald-600 transition-colors">
                  {service.title}
                </h3>
                
                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              <div>
                <div className="border-t border-slate-100 pt-5 space-y-2.5">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <a
                  href="#lien-he"
                  className="mt-6 w-full py-3 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 hover:text-emerald-600 font-mono text-xs font-bold border border-slate-200 hover:border-emerald-500/40 flex items-center justify-center space-x-1.5 transition-all"
                >
                  <span>Liên hệ nhận tư vấn</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
