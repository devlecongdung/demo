import React, { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, AlertCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Làm tool có thực sự không cần cọc trước không?",
      a: "Hoàn toàn CHÍNH XÁC! Enzo tin tưởng khách hàng tuyệt đối. Quý khách chỉ cần đưa ra ý tưởng, chúng tôi sẽ lập trình và hoàn thiện bản demo hoàn chỉnh gửi quý khách test thử trực tiếp. Chỉ khi nào quý khách nghiệm thu hài lòng 100% thì mới thanh toán chi phí và nhận bản quyền.",
    },
    {
      q: "Khi tool bị lỗi hoặc trang đích thay đổi cấu trúc thì có được bảo hành không?",
      a: "Tất cả phần mềm làm tại Enzo đều được bảo hành LỖI TRỌN ĐỜI. Nếu trang đích đổi thuật toán khiến tool không chạy được, chúng tôi hỗ trợ cập nhật sửa chữa nhanh nhất có thể. Trong 30 ngày đầu, chúng tôi hỗ trợ cập nhật hoàn toàn MIỄN PHÍ.",
    },
    {
      q: "Tool có thể chạy đa luồng và thay đổi IP liên tục được không?",
      a: "Có! Tất cả các tool nuôi nick, auto reg, crawl dữ liệu lớn đều được tích hợp chạy đa luồng xử lý đồng thời. Chúng tôi kết nối được với TMProxy, Tinsoft, Proxy tĩnh quốc tế, USB Dcom xoay IP, LTE xoay để bảo vệ an toàn cho tài khoản của bạn.",
    },
    {
      q: "Phần mềm có chạy được trên VPS (Máy chủ ảo) không?",
      a: "Có, các phần mềm chạy dạng CLI Script hay GUI cài đặt đều hoạt động hoàn hảo 24/7 trên các hệ điều hành VPS Windows. Enzo sẽ hỗ trợ cài đặt cấu hình ban đầu trực tiếp qua UltraView/AnyDesk cho bạn.",
    },
    {
      q: "Tôi có được hỗ trợ tùy chỉnh thêm chức năng sau khi đã mua không?",
      a: "Hoàn toàn được! Sau khi bàn giao, nếu quý khách có nhu cầu phát triển thêm chức năng mới, Enzo sẽ tiếp nhận yêu cầu nâng cấp với mức chi phí hỗ trợ cực kỳ ưu đãi cho khách quen.",
    },
  ];

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">CÂU HỎI THƯỜNG GẶP</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
            Giải Đáp Thắc Mắc Cho Bạn
          </p>
          <p className="text-slate-600 mt-4 text-base">
            Những băn khoăn phổ biến của quý khách hàng trước khi bắt tay lập trình phần mềm automation MMO cùng Enzo.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-300 ${
                  isOpen
                    ? "bg-white border-emerald-500/45 shadow-[0_4px_16px_rgba(16,185,129,0.06)]"
                    : "bg-slate-50 border-slate-200/80 hover:bg-slate-100 hover:border-slate-300"
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <span className="font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? "text-emerald-600" : "text-slate-400"}`} />
                    {faq.q}
                  </span>
                  <span className={`p-1 rounded-lg border border-slate-200 bg-white text-slate-500 shrink-0`}>
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-1 text-slate-600 text-xs sm:text-sm leading-relaxed border-t border-slate-100">
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-5 bg-amber-50 border border-amber-200/80 rounded-2xl flex items-start space-x-3.5 shadow-sm">
          <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Chính Sách Hoàn Toàn Miễn Phí Tư Vấn</h4>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Dù bạn làm hay không làm tool tại Enzo, chúng tôi vẫn hỗ trợ giải đáp các băn khoăn kỹ thuật hoặc định hướng thiết kế phần mềm MMO hoàn toàn miễn phí. Đừng ngần ngại inbox để kết nối ngay!
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
