import React, { useState, useEffect, useRef } from "react";
import { Terminal, Play, Square, RefreshCw, Database, Bot, Users } from "lucide-react";

interface LogLine {
  text: string;
  type: "info" | "success" | "warning" | "error" | "system";
  time: string;
}

export default function ConsoleShowcase() {
  const [activeTab, setActiveTab] = useState<"scraper" | "social" | "reg">("scraper");
  const [isRunning, setIsRunning] = useState(true);
  const [logs, setLogs] = useState<LogLine[]>([]);
  const logContainerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const getInitialLogs = (tab: typeof activeTab): LogLine[] => {
    const time = new Date().toLocaleTimeString();
    switch (tab) {
      case "scraper":
        return [
          { text: "System initialized. Enzo Scraper Engine v2.4.0 started.", type: "system", time },
          { text: "Loading target config: Shopee & TikTok Shop API parameters.", type: "info", time },
          { text: "Loaded 25 premium proxy servers from TMProxy.", type: "success", time },
          { text: "Ready to start.", type: "warning", time }
        ];
      case "social":
        return [
          { text: "System initialized. Enzo Social Bot v1.8 started.", type: "system", time },
          { text: "Checking Telegram session database...", type: "info", time },
          { text: "Active sessions: 150 accounts connected via SOCKS5 Proxy.", type: "success", time },
          { text: "Waiting for queue trigger.", type: "warning", time }
        ];
      case "reg":
        return [
          { text: "System initialized. Enzo Multi-Account Creator v4.1.", type: "system", time },
          { text: "LDPlayer emulator manager connected. Ready to start 5 instances.", type: "success", time },
          { text: "Dcom device detected on COM3. IP rotation configured.", type: "info", time },
          { text: "OTP service API token validated. Balance: 154,000 VNĐ.", type: "success", time }
        ];
    }
  };

  useEffect(() => {
    setLogs(getInitialLogs(activeTab));
    setIsRunning(true);
  }, [activeTab]);

  // Simulation steps
  const scraperSteps = [
    { text: "Crawling catalog URL: https://shopee.vn/search?keyword=keyboard...", type: "info" },
    { text: "Bypassing Cloudflare protection... Status: 200 OK", type: "success" },
    { text: "Extracting product: 'Bàn phím cơ Enzo Pro' | Price: 450,000đ", type: "success" },
    { text: "Extracted: 'Bàn phím cơ Enzo Lite' | Stock: 150 items", type: "success" },
    { text: "Rotating proxy IP address to prevent rate-limit...", type: "warning" },
    { text: "Proxy rotated successfully. New IP: 103.221.220.15", type: "info" },
    { text: "Saving 15 products data structure to RAM memory cache...", type: "info" },
    { text: "Excel output saved: 'shopee_export_data.xlsx' (50 rows inserted)", type: "success" },
  ];

  const socialSteps = [
    { text: "Fetching broadcast list: 120 targets found.", type: "info" },
    { text: "Sending message to Group 'Cộng Đồng MMO Việt Nam'...", type: "info" },
    { text: "Message sent successfully. Group size: 12,450 members.", type: "success" },
    { text: "Sleeping for 45 seconds (Anti-spam interval)...", type: "warning" },
    { text: "Auto-reply triggered: User @dev_enzo102 requested bot specs.", type: "info" },
    { text: "Delivered reply template in 0.4 seconds. Success.", type: "success" },
    { text: "Sending message to User '0399318119' on Zalo API...", type: "info" },
    { text: "Delivered success message containing Zalo CTA template.", type: "success" },
  ];

  const regSteps = [
    { text: "Starting thread #1 | Instance: LDPlayer-1 | Profile: NickFB_01", type: "info" },
    { text: "Rotating Dcom IP... Success.", type: "warning" },
    { text: "Requesting phone OTP for account signup...", type: "info" },
    { text: "OTP Received: '458129' from RentOTP API.", type: "success" },
    { text: "Account created successfully. Saving credentials to Database.", type: "success" },
    { text: "Profile details: Username: enzo_mmo_99 | Status: Active", type: "info" },
    { text: "Thread #2 initialized | Instance: LDPlayer-2 | Profile: NickFB_02", type: "info" },
    { text: "Account registration batch completed. All OK.", type: "system" },
  ];

  useEffect(() => {
    if (!isRunning) return;

    let stepIndex = 0;
    const steps = activeTab === "scraper" ? scraperSteps : activeTab === "social" ? socialSteps : regSteps;

    intervalRef.current = setInterval(() => {
      const time = new Date().toLocaleTimeString();
      const currentStep = steps[stepIndex];
      
      setLogs((prev) => [
        ...prev,
        { text: currentStep.text, type: currentStep.type as any, time }
      ]);

      stepIndex = (stepIndex + 1) % steps.length;
    }, 2500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, activeTab]);

  // Auto scroll to bottom of console logs (WITHOUT using scrollIntoView, which triggers window page jumping)
  useEffect(() => {
    if (logContainerRef.current) {
      logContainerRef.current.scrollTop = logContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const handleToggleRun = () => {
    setIsRunning(!isRunning);
  };

  const handleClear = () => {
    setLogs([]);
  };

  return (
    <section id="demo-console" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Light accent circles in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold font-mono tracking-widest text-emerald-600 uppercase">DEMO TRỰC QUAN</h2>
            <p className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              Xem Cách Tool Của Bạn Vận Hành Thực Tế
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Các tool do Enzo lập trình luôn được tối ưu mã nguồn chạy cực mượt, ghi nhận lịch sử log chi tiết chuẩn xác từng giây. Hãy chọn tabs bên cạnh để xem các kịch bản chạy thử giả lập!
            </p>

            {/* Quick stats with icons */}
            <div className="space-y-4 pt-4 border-t border-slate-200">
              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600 border border-emerald-100 shrink-0">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Tối ưu hóa đa luồng (Multi-thread)</p>
                  <p className="text-xs text-slate-500">Xử lý cùng lúc hàng ngàn yêu cầu nhanh chóng.</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-sky-50 rounded-xl text-sky-600 border border-sky-100 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Tự động hóa toàn diện</p>
                  <p className="text-xs text-slate-500">Giải captcha, OTP, đổi IP không cần can thiệp thủ công.</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 text-sm">
                <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600 border border-indigo-100 shrink-0">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">Giao diện (GUI) thân thiện</p>
                  <p className="text-xs text-slate-500">Hỗ trợ thiết kế giao diện nút bấm dễ thao tác cho người mới.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Console Showcase Column - Beautiful Slate Container */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl flex flex-col h-[480px]">
              
              {/* Terminal Title Bar */}
              <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-mono text-slate-400 ml-2">enzo_terminal_shell.sh</span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handleToggleRun}
                    className={`px-3 py-1 text-[10px] font-mono font-bold rounded-md flex items-center space-x-1.5 transition-all ${
                      isRunning 
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20 hover:bg-amber-500/20" 
                        : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20"
                    }`}
                  >
                    {isRunning ? (
                      <>
                        <Square className="w-2.5 h-2.5 fill-amber-400" />
                        <span>TẠM DỪNG</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-2.5 h-2.5 fill-emerald-400" />
                        <span>TIẾP TỤC</span>
                      </>
                    )}
                  </button>
                  <button
                    onClick={handleClear}
                    className="p-1 text-slate-500 hover:text-slate-300 rounded-md hover:bg-slate-900 transition-colors"
                    title="Xóa logs"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Tab Selector inside terminal */}
              <div className="bg-slate-950/40 px-3 py-2 border-b border-slate-900 flex space-x-1.5 overflow-x-auto shrink-0">
                <button
                  onClick={() => setActiveTab("scraper")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                    activeTab === "scraper"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25"
                      : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  🌐 Web Scraper
                </button>
                <button
                  onClick={() => setActiveTab("social")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                    activeTab === "social"
                      ? "bg-sky-500/10 text-sky-400 border border-sky-500/25"
                      : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  💬 Social Broadcast Bot
                </button>
                <button
                  onClick={() => setActiveTab("reg")}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors shrink-0 ${
                    activeTab === "reg"
                      ? "bg-violet-500/10 text-violet-400 border border-violet-500/25"
                      : "text-slate-500 hover:text-slate-300 hover:bg-slate-900"
                  }`}
                >
                  👤 Multi-Reg Emulator
                </button>
              </div>

              {/* Logs Stream Container */}
              <div 
                ref={logContainerRef}
                className="flex-1 p-5 overflow-y-auto font-mono text-[11px] sm:text-xs space-y-2.5 bg-slate-950/85"
              >
                {logs.length === 0 ? (
                  <p className="text-slate-600 italic">Terminal empty. Click 'Run Simulator' to start generating logs.</p>
                ) : (
                  logs.map((log, index) => {
                    let textClass = "text-slate-300";
                    let prefix = "[INFO]";

                    if (log.type === "success") {
                      textClass = "text-emerald-400";
                      prefix = "[SUCCESS] ✔";
                    } else if (log.type === "warning") {
                      textClass = "text-amber-400";
                      prefix = "[SLEEP] 💤";
                    } else if (log.type === "error") {
                      textClass = "text-rose-400 font-bold";
                      prefix = "[ERROR] ❌";
                    } else if (log.type === "system") {
                      textClass = "text-sky-400 font-bold";
                      prefix = "[SYSTEM]";
                    }

                    return (
                      <div key={index} className="flex items-start space-x-2 animate-in fade-in slide-in-from-bottom-1 duration-150">
                        <span className="text-slate-600 select-none shrink-0">[{log.time}]</span>
                        <span className={`${textClass} shrink-0 font-bold`}>{prefix}</span>
                        <span className={textClass}>{log.text}</span>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Status bar */}
              <div className="bg-slate-950 border-t border-slate-800 px-4 py-2 flex items-center justify-between text-[10px] font-mono text-slate-500 shrink-0 select-none">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center">
                    <span className={`w-2 h-2 rounded-full mr-1.5 animate-pulse ${isRunning ? "bg-emerald-500" : "bg-amber-500"}`} />
                    {isRunning ? "STATUS: ACTIVE" : "STATUS: PAUSED"}
                  </span>
                  <span>CPU: 4.5%</span>
                  <span>THREADS: 32</span>
                </div>
                <span>ENZO TECH &copy; 2026</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
