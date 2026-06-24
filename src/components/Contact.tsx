import React, { useState } from "react";
import { Send, Facebook, Phone, MessageSquare, Mail, ClipboardCopy, Check, Bot } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [platform, setPlatform] = useState<"tele" | "zalo" | "fb">("tele");
  const [contactValue, setContactValue] = useState("");
  const [detail, setDetail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedValue(label);
    setTimeout(() => setCopiedValue(null), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contactValue.trim() || !detail.trim()) {
      setErrorMsg("Vui lòng nhập đầy đủ các trường thông tin!");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const botToken = "8264970519:AAEuYjnCJ_2d7_IYJaGGVVbs-TGObtQze-Q";
      const chatId = "6104974812";
      
      const platformLabel = platform === "fb" ? "Facebook Link" : platform === "zalo" ? "Số điện thoại Zalo" : "Username Telegram";
      
      const text = `<b>🔔 CÓ YÊU CẦU LÀM TOOL MỚI!</b>\n\n` +
                   `<b>👤 Họ và tên:</b> ${name.trim()}\n` +
                   `<b>📱 Nền tảng:</b> ${platformLabel}\n` +
                   `<b>🔗 Thông tin liên hệ:</b> ${contactValue.trim()}\n\n` +
                   `<b>💡 Ý tưởng làm tool:</b>\n${detail.trim()}`;

      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: "HTML",
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
        setName("");
        setContactValue("");
        setDetail("");
        setErrorMsg(null);
        setTimeout(() => {
          setIsSubmitted(false);
        }, 8000);
      } else {
        throw new Error("Không thể gửi tin nhắn qua Telegram Bot. Vui lòng kiểm tra lại đường truyền hoặc liên hệ trực tiếp.");
      }
    } catch (err: any) {
      setErrorMsg(err.message || "Đã xảy ra lỗi khi gửi. Vui lòng liên hệ trực tiếp qua chat.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactList = [
    { label: "FACEBOOK", value: "@dev.enzo102", url: "https://facebook.com/dev.enzo102", icon: <Facebook className="w-5 h-5 text-blue-600" /> },
    { label: "TELEGRAM", value: "@botenzo", url: "https://t.me/botenzo", icon: <Send className="w-5 h-5 text-sky-500" /> },
    { label: "ZALO / PHONE", value: "0399318119", url: "https://zalo.me/0399318119", icon: <MessageSquare className="w-5 h-5 text-emerald-600" /> },
  ];

  return (
    <section id="lien-he" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">THÔNG TIN LIÊN HỆ</h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 leading-tight">
            Kết Nối Ngay - Triển Khai Nhanh Chóng
          </p>
          <p className="text-slate-600 mt-4 text-base">
            Hãy liên hệ trực tiếp với Enzo qua các kênh chính thức dưới đây hoặc để lại tin nhắn nhanh để nhận phản hồi chỉ trong 5-15 phút.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          
          {/* Left Column - Contact Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100">
                  <Bot className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Enzo Auto Bot</h3>
                  <p className="text-xs text-slate-500">Lập trình viên chuyên nghiệp MMO</p>
                </div>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">
                Chúng tôi làm việc kể cả ngày lễ và chủ nhật để đảm bảo tiến độ bàn giao sản phẩm nhanh nhất cho quý khách hàng.
              </p>

              {/* Channels List */}
              <div className="space-y-4 pt-2">
                {contactList.map((contact, index) => (
                  <div key={index} className="flex items-center justify-between p-3.5 bg-slate-50 rounded-xl border border-slate-100 group hover:border-emerald-500/30 transition-all">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-white rounded-lg border border-slate-200">
                        {contact.icon}
                      </div>
                      <div>
                        <p className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">{contact.label}</p>
                        <a
                          href={contact.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-slate-900 hover:text-emerald-600 transition-colors"
                        >
                          {contact.value}
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1">
                      <button
                        onClick={() => handleCopy(contact.value, contact.label)}
                        className="p-2 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg text-slate-500 transition-colors"
                        title="Copy"
                      >
                        {copiedValue === contact.label ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <ClipboardCopy className="w-3.5 h-3.5" />
                        )}
                      </button>
                      <a
                        href={contact.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg transition-colors font-mono text-[10px] font-bold px-3.5"
                      >
                        CHAT
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* No Spam Alert */}
              <div className="text-[11px] font-mono text-slate-400 bg-slate-50 p-3 rounded-lg text-center border border-slate-200/50">
                ⚠️ Cam kết không lưu dữ liệu nhạy cảm, tuyệt đối bảo mật thông tin dự án của khách hàng.
              </div>
            </div>
          </div>

          {/* Right Column - Quick Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Để Lại Tin Nhắn Nhanh</h3>
              <p className="text-sm text-slate-600 mb-6">Enzo sẽ nhận được yêu cầu của bạn qua Telegram ngay lập tức và liên hệ tư vấn sớm nhất.</p>

              {isSubmitted ? (
                <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-6 text-center space-y-3 animate-in fade-in duration-200">
                  <div className="w-12 h-12 bg-emerald-100 border border-emerald-300 rounded-full flex items-center justify-center mx-auto text-emerald-600 text-xl font-bold">✔</div>
                  <h4 className="font-bold text-base text-slate-900">Gửi Yêu Cầu Thành Công!</h4>
                  <p className="text-xs text-slate-600 max-w-sm mx-auto leading-relaxed">
                    Hệ thống đã tự động chuyển tiếp ý tưởng của bạn tới Telegram của Enzo. Chúng tôi sẽ liên hệ lại bạn trong ít phút!
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {errorMsg && (
                    <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 rounded-xl text-xs font-semibold">
                      ⚠️ {errorMsg}
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Họ Và Tên Của Bạn <span className="text-rose-500">*</span></label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 text-sm"
                      placeholder="Nguyễn Văn A"
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-700">Chọn nền tảng liên hệ <span className="text-rose-500">*</span></label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        type="button"
                        onClick={() => { setPlatform("tele"); setContactValue(""); }}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold font-mono border transition-all flex items-center justify-center space-x-1.5 ${
                          platform === "tele"
                            ? "bg-sky-50 border-sky-400 text-sky-700"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                        disabled={isSubmitting}
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>Telegram</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => { setPlatform("zalo"); setContactValue(""); }}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold font-mono border transition-all flex items-center justify-center space-x-1.5 ${
                          platform === "zalo"
                            ? "bg-emerald-50 border-emerald-400 text-emerald-700"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                        disabled={isSubmitting}
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Zalo</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => { setPlatform("fb"); setContactValue(""); }}
                        className={`py-2.5 px-3 rounded-xl text-xs font-bold font-mono border transition-all flex items-center justify-center space-x-1.5 ${
                          platform === "fb"
                            ? "bg-blue-50 border-blue-400 text-blue-700"
                            : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                        }`}
                        disabled={isSubmitting}
                      >
                        <Facebook className="w-3.5 h-3.5" />
                        <span>Facebook</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {platform === "fb" && (
                      <>
                        <label className="text-xs font-bold text-slate-700">Link Facebook của bạn <span className="text-rose-500">*</span></label>
                        <input
                          type="url"
                          value={contactValue}
                          onChange={(e) => setContactValue(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 text-sm"
                          placeholder="Ví dụ: https://facebook.com/username..."
                          required
                          disabled={isSubmitting}
                        />
                      </>
                    )}
                    {platform === "zalo" && (
                      <>
                        <label className="text-xs font-bold text-slate-700">Số điện thoại Zalo của bạn <span className="text-rose-500">*</span></label>
                        <input
                          type="tel"
                          value={contactValue}
                          onChange={(e) => setContactValue(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 text-sm"
                          placeholder="Ví dụ: 0399318119"
                          required
                          disabled={isSubmitting}
                        />
                      </>
                    )}
                    {platform === "tele" && (
                      <>
                        <label className="text-xs font-bold text-slate-700">Username Telegram của bạn <span className="text-rose-500">*</span></label>
                        <input
                          type="text"
                          value={contactValue}
                          onChange={(e) => setContactValue(e.target.value)}
                          className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 text-sm"
                          placeholder="Ví dụ: @username"
                          required
                          disabled={isSubmitting}
                        />
                      </>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-700">Chi tiết ý tưởng làm tool <span className="text-rose-500">*</span></label>
                    <textarea
                      value={detail}
                      onChange={(e) => setDetail(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-emerald-500 text-sm"
                      placeholder="Mô tả tóm tắt kịch bản cần bot tự động hóa..."
                      required
                      disabled={isSubmitting}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-400 text-white font-mono text-xs font-bold rounded-xl shadow-md hover:shadow-lg transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? "ĐANG GỬI YÊU CẦU..." : "GỬI YÊU CẦU NGHIÊN CỨU MIỄN PHÍ 🚀"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
