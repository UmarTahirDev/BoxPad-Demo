"use client";

import { Inbox, Contact, Bot, GitBranch, Megaphone, Settings, Menu, PanelRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

const NAV = [
  { icon: Inbox, label: "Inbox", active: true },
  { icon: Contact, label: "Contacts" },
  { icon: Bot, label: "AI Employees" },
  { icon: GitBranch, label: "Workflows" },
  { icon: Megaphone, label: "Campaigns" },
];

interface Props {
  onToggleSidebar: () => void;
  onToggleDetails: () => void;
}

/** Top navigation — responsive with hamburger on mobile */
export default function TopNav({ onToggleSidebar, onToggleDetails }: Props) {
  return (
    <nav className="h-12 flex items-center px-3 md:px-4 border-b bg-card shrink-0 gap-2">
      {/* Mobile hamburger */}
      <Button variant="ghost" size="icon" className="size-8 lg:hidden" onClick={onToggleSidebar}>
        <Menu className="size-4" />
      </Button>

      {/* Logo */}
      <div className="flex items-baseline shrink-0">
        <span className="text-base font-extrabold text-pink-500 tracking-tight">BOX</span>
        <span className="text-base font-semibold tracking-tight">pad</span>
      </div>

      <Separator orientation="vertical" className="h-5 mx-1 hidden md:block" />

      {/* Nav items — hidden on small mobile */}
      <div className="hidden sm:flex items-center gap-0.5 flex-1 ml-1">
        {NAV.map((item) => (
          <Button
            key={item.label}
            variant={item.active ? "secondary" : "ghost"}
            size="sm"
            className={`gap-1.5 text-xs h-7 px-2.5 ${item.active ? "bg-blue-50 text-blue-600 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-400" : ""}`}
          >
            <item.icon className="size-3.5" />
            <span className="hidden md:inline">{item.label}</span>
          </Button>
        ))}
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Right */}
      <div className="flex items-center gap-1.5 shrink-0">
        <Button variant="ghost" size="icon" className="size-8"><Settings className="size-4" /></Button>
        {/* Details toggle on tablet */}
        <Button variant="ghost" size="icon" className="size-8 xl:hidden" onClick={onToggleDetails}>
          <PanelRight className="size-4" />
        </Button>
        <Avatar className="size-7">
          <AvatarFallback className="bg-orange-400 text-white text-xs font-semibold">M</AvatarFallback>
        </Avatar>
        <span className="text-xs font-medium whitespace-nowrap hidden sm:inline">Michael Johnson</span>
      </div>
    </nav>
  );
}
