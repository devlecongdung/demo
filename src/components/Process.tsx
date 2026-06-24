import React from "react";
import { MessageSquare, Calendar, Code, Play, CheckCircle2, UserCheck, ArrowRight } from "lucide-react";

export default function Process() {
  const steps = [
    {
      number: "01",
      title: "Trao Đổi Ý Tưởng",
      icon: <MessageSquare className="w-6 h-6 text-emerald-600" />,
      description: "Khách hàng gửi mô tả yêu cầu làm tool qua Telegram, Zalo hoặc Facebook. Enzo tư vấn giải pháp tối ưu, tiết kiệm chi phí hoàn toàn miễn phí.",
      badge: "Free 100%"
    },
    {
      number: "02",
      title: "Báo Giá & Hẹn Ngày",
      icon: <Calendar className="w-6 h-6 text-sky-600" />,
      description: "Thống nhất chức năng, kinh phí và thời gian bàn giao dự kiến. Cam kết: KHÔNG CẦN CỌC TRƯỚC bất kỳ đồng nào để bắt đầu.",
      badge: "Không Cần Cọc 💸"
    },
    {
      number: "03",
      title: "Lập Trình & Test Lỗi",
      icon: <Code className="w-6 h-6 text-violet-600" />,
      description: "Enzo tiến hành thiết kế giao diện (GUI) và lập trình xử lý logic đa luồng, vượt captcha, tối ưu tốc độ và bộ nhớ RAM. Test nội bộ kỹ lưỡng.",
      badge: "Tối Ưu Sạch Sẽ"
    },
    {
      number: "04",
      title: "Chạy Thử Nghiệm (Demo)",
      icon: <Play className="w-6 h-6 text-amber-600" />,
      description: "Gửi bản demo cho khách hàng tự tay test, chạy thử trên máy tính hoặc VPS cá nhân để kiểm chứng xem đã đúng 100% yêu cầu đặt ra chưa.",
      badge: "Test Trực Tiếp"
    },
    {
      number: "05",
      title: "Thanh Toán & Bàn Giao",
      icon: <UserCheck className="w-6 h-6 text-emerald-600" />,
      description: "Khách hàng hài lòng 100% với bản demo mới tiến hành chuyển khoản thanh toán. Enzo bàn giao bản quyền phần mềm + hỗ trợ cấu hình VPS trọn đời.",
      badge: "Xong Mới Trả Tiền 🔥"
    },
  ];

  return (
    <section id="quy-trinh" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative vertical line in background for desktop */}
      <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-emerald-500/15 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">QUY TRÌNH LÀM VIỆC</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
            Minh Bạch, Nhanh Chóng & Tuyệt Đối Tin Cậy
          </p>
          <p className="text-slate-600 mt-4 text-base">
            Quy trình khép kín giúp bạn sở hữu phần mềm tự động hóa chất lượng cao mà không lo lắng về rủi ro lừa đảo, scam tiền cọc.
          </p>
        </div>

        {/* Steps Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="relative bg-slate-50 border border-slate-200/80 rounded-2xl p-6 flex flex-col justify-between group hover:border-emerald-500/40 hover:bg-white hover:shadow-md transition-all duration-300"
            >
              {/* Number and Badge */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-3xl font-black font-mono text-slate-200 group-hover:text-emerald-500/15 transition-colors">
                  {step.number}
                </span>
                <span className="px-2.5 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold font-mono text-slate-600 shadow-sm">
                  {step.badge}
                </span>
              </div>

              {/* Icon and Info */}
              <div className="space-y-4">
                <div className="p-3 bg-white rounded-xl w-fit border border-slate-200 group-hover:bg-emerald-50 group-hover:border-emerald-100 transition-all">
                  {step.icon}
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              {/* Connecting indicator for visual flair */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-20 text-slate-300 pointer-events-none group-hover:text-emerald-500 transition-colors">
                  <ArrowRight className="w-5 h-5" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Big CTA summary */}
        <div className="mt-16 bg-emerald-50/45 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="text-left">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Sẵn Sàng Biến Ý Tưởng Thành Hiện Thực?
            </h3>
            <p className="text-sm text-slate-600 mt-1 max-w-xl">
              Chỉ cần gửi mô tả, bạn không mất bất cứ chi phí nào cho đến khi kiểm tra và hài lòng với chất lượng tool của Enzo.
            </p>
          </div>
          <a
            href="#lien-he"
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold font-mono text-xs rounded-xl shadow-md transition-all shrink-0"
          >
            Bắt đầu trao đổi ngay 🤝
          </a>
        </div>
      </div>
    </section>
  );
}
