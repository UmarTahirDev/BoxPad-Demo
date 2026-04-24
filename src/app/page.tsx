"use client";

import { useState, useEffect } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import TopNav from "@/components/TopNav";
import Sidebar from "@/components/Sidebar";
import ChatList from "@/components/ChatList";
import ChatArea from "@/components/ChatArea";
import DetailsPanel from "@/components/DetailsPanel";
import type { AppPhase } from "@/types";

/**
 * Responsive 4-panel inbox application.
 *
 * Breakpoints:
 * - Desktop (≥1024px): All 4 panels
 * - Tablet (768–1023px): ChatList + ChatArea (sidebar/details toggle)
 * - Mobile (<768px): Single panel view with navigation
 */
export default function HomePage() {
  const [phase, setPhase] = useState<AppPhase>("loading");
  const [activeId, setActiveId] = useState(1);
  /* Mobile/tablet panel navigation */
  const [mobileView, setMobileView] = useState<"list" | "chat" | "details">("list");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [detailsOpen, setDetailsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setPhase("ready"), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSelectConv = (id: number) => {
    setActiveId(id);
    setMobileView("chat");
  };

  return (
    <>
      <LoadingScreen visible={phase === "loading"} />

      {phase === "ready" && (
        <div className="flex flex-col h-screen animate-fade-in">
          <TopNav
            onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
            onToggleDetails={() => setDetailsOpen(!detailsOpen)}
          />

          <div className="flex flex-1 overflow-hidden relative">
            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
              <div className="lg:hidden fixed inset-0 z-40 bg-black/40" onClick={() => setSidebarOpen(false)} />
            )}

            {/* Sidebar: always on desktop, drawer on mobile */}
            <div className={`
              hidden lg:flex lg:relative lg:z-auto
              ${sidebarOpen ? "!flex fixed z-50 top-14 left-0 bottom-0 shadow-xl" : ""}
            `}>
              <Sidebar />
            </div>

            {/* ChatList: always on desktop/tablet, conditional on mobile */}
            <div className={`
              flex-shrink-0
              ${mobileView !== "list" ? "hidden md:flex" : "flex"}
              w-full md:w-[300px]
            `}>
              <ChatList activeId={activeId} onSelect={handleSelectConv} />
            </div>

            {/* ChatArea: always on desktop/tablet, conditional on mobile */}
            <div className={`
              flex-1 min-w-0
              ${mobileView !== "chat" ? "hidden md:flex" : "flex"}
            `}>
              <ChatArea
                onBack={() => setMobileView("list")}
                onShowDetails={() => { setMobileView("details"); setDetailsOpen(true); }}
              />
            </div>

            {/* DetailsPanel: always on desktop, toggle on tablet, conditional on mobile */}
            <div className={`
              hidden xl:flex xl:relative
              ${detailsOpen ? "!flex fixed z-50 top-14 right-0 bottom-0 shadow-xl md:relative md:z-auto" : ""}
              ${mobileView === "details" ? "!flex w-full md:w-auto" : ""}
            `}>
              <DetailsPanel onClose={() => { setDetailsOpen(false); setMobileView("chat"); }} />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
