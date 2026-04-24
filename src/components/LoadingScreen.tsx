"use client";

import { Sparkles, Mail, Users, Settings, MessageSquare } from "lucide-react";

interface LoadingScreenProps {
  visible: boolean;
}

/**
 * Full-screen animated splash screen with glowing ring portal,
 * floating glassmorphic icons, and app preview card at bottom.
 */
export default function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-start pt-[8vh]
        bg-gradient-to-b from-navy-950 via-navy-800 to-navy-900
        loading-grid-bg transition-all duration-800 ease-in-out
        ${!visible ? "opacity-0 scale-105 pointer-events-none" : "opacity-100 scale-100"}`}
    >
      {/* Ambient glow */}
      <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-cyan-500/[0.07] blur-[100px]" />
      <div className="absolute top-[10%] right-[20%] w-[200px] h-[200px] rounded-full bg-blue-500/[0.05] blur-[80px]" />
      <div className="absolute top-[25%] left-[15%] w-[150px] h-[150px] rounded-full bg-cyan-400/[0.04] blur-[60px]" />

      {/* Floating Icons */}
      {[
        { Icon: Sparkles, pos: "top-[8%] left-[18%]", size: 24, w: "w-14 h-14", delay: "0s" },
        { Icon: Mail, pos: "top-[35%] left-[8%]", size: 20, w: "w-12 h-12", delay: "1.5s" },
        { Icon: Users, pos: "top-[55%] left-[14%]", size: 20, w: "w-[50px] h-[50px]", delay: "3s" },
        { Icon: Settings, pos: "top-[6%] right-[12%]", size: 20, w: "w-[50px] h-[50px]", delay: "0.8s" },
        { Icon: MessageSquare, pos: "top-[22%] right-[15%]", size: 24, w: "w-[58px] h-[58px]", delay: "2.2s" },
      ].map(({ Icon, pos, size, w, delay }, i) => (
        <div
          key={i}
          className={`absolute ${pos} ${w} rounded-full bg-white/[0.07] backdrop-blur-md border border-white/[0.12] flex items-center justify-center text-white/70 animate-float`}
          style={{ animationDelay: delay }}
        >
          <Icon size={size} />
        </div>
      ))}

      {/* Glowing Ring */}
      <div className="relative w-[240px] h-[240px] mb-10 mt-[2vh]">
        <div className="absolute inset-[-40px] rounded-full bg-cyan-500/[0.08] blur-[80px] animate-pulse-glow" />
        <div className="absolute inset-[-20px] rounded-full bg-cyan-400/[0.05] blur-[40px]" />
        <div className="absolute inset-0 rounded-full loading-ring-base opacity-60" />
        <div className="absolute inset-0 rounded-full loading-ring-glow animate-spin-slow" />
        <div className="absolute inset-5 rounded-full loading-ring-inner animate-spin-medium opacity-70" />
        <div className="absolute inset-2 rounded-full border-[2px] border-transparent animate-spin-slower drop-shadow-[0_0_10px_rgba(56,189,248,0.3)]" style={{ borderTopColor: "rgba(56,189,248,0.3)" }} />
        <div className="absolute inset-[30%] rounded-full bg-radial-[at_center] from-cyan-400/15 to-transparent animate-pulse-glow" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-4 rounded-full bg-cyan-300/40 blur-md" />
      </div>

      {/* Text */}
      <h1 className="text-[2.8rem] font-bold text-white mb-3 text-center tracking-tight italic font-serif animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
        Extracting Information...
      </h1>
      <p className="text-base text-white/50 text-center max-w-[420px] leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.8s" }}>
        We are extracting information from the above honey combs to your system
      </p>
      <div className="flex gap-2 mt-8 animate-fade-in-up" style={{ animationDelay: "1s" }}>
        {[0, 0.3, 0.6].map((d) => (
          <div key={d} className="w-2 h-2 rounded-full animate-dot-pulse" style={{ animationDelay: `${d}s` }} />
        ))}
      </div>

      {/* App Preview Card */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[88%] max-w-[950px] h-[42%] rounded-t-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/10">
        <div className="h-7 bg-white flex items-center px-4 gap-3 border-b border-gray-200 shrink-0">
          <div className="flex items-baseline">
            <span className="text-[9px] font-extrabold text-pink-500">BOX</span>
            <span className="text-[9px] font-semibold text-gray-800">pad</span>
          </div>
          <div className="flex gap-3 ml-2">
            {["Inbox", "Contacts", "AI Employees", "Workflows", "Campaigns"].map((item) => (
              <span key={item} className={`text-[7px] ${item === "Inbox" ? "text-blue-600 bg-blue-50 px-1.5 py-0.5 rounded" : "text-gray-500"}`}>{item}</span>
            ))}
          </div>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="w-4 h-4 rounded-full bg-orange-400 flex items-center justify-center text-[6px] text-white font-bold">M</div>
            <span className="text-[7px] text-gray-700">Michael Johnson</span>
          </div>
        </div>
        <div className="flex flex-1 bg-white" style={{ height: "calc(100% - 28px)" }}>
          <div className="w-[14%] border-r border-gray-100 p-2 flex flex-col gap-1">
            <span className="text-[7px] font-bold text-gray-800 mb-1">Inbox</span>
            {["My Inbox", "All", "Unassigned"].map((i) => (
              <div key={i} className="flex items-center gap-1"><div className="w-2 h-2 rounded bg-gray-200" /><span className="text-[6px] text-gray-500">{i}</span></div>
            ))}
          </div>
          <div className="w-[22%] border-r border-gray-100 p-2 flex flex-col gap-1">
            <span className="text-[7px] font-semibold text-gray-800">Michael Johnson</span>
            {[{ n: "O", c: "bg-orange-400", a: true }, { n: "S", c: "bg-green-500", a: false }, { n: "F", c: "bg-blue-500", a: false }].map((c) => (
              <div key={c.n} className={`flex items-center gap-1.5 p-1 rounded ${c.a ? "bg-amber-50 border-l-2 border-l-orange-400" : ""}`}>
                <div className={`w-4 h-4 rounded-full ${c.c} text-[6px] text-white font-bold flex items-center justify-center`}>{c.n}</div>
                <div className="w-12 h-1.5 bg-gray-200 rounded" />
              </div>
            ))}
          </div>
          <div className="flex-1 p-2 flex flex-col gap-1.5">
            <span className="text-[7px] font-semibold text-gray-800">Olivia Mckinsey</span>
            <div className="self-start bg-gray-100 rounded-lg px-2 py-1 max-w-[65%]"><span className="text-[5.5px] text-gray-700">Hi, I recently joined Fit4Life...</span></div>
            <div className="self-end bg-gradient-to-r from-amber-400 to-orange-400 rounded-lg px-2 py-1 max-w-[65%]"><span className="text-[5.5px] text-gray-800">Hello! Let&apos;s fix this quickly...</span></div>
          </div>
          <div className="w-[22%] border-l border-gray-100 p-2 flex flex-col gap-1">
            <span className="text-[7px] font-semibold text-gray-800">Details</span>
            {[["Assignee", "James West"], ["Team", "Sales Team"]].map(([k, v]) => (
              <div key={k} className="flex justify-between"><span className="text-[5px] text-gray-400">{k}</span><span className="text-[5px] text-gray-700">{v}</span></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
