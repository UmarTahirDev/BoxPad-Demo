"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import {
  MoreVertical, Moon, Copy, Image as ImageIcon, Video,
  FileText, Smile, Pen, Sparkles, Mic, CheckCheck, ArrowLeft, PanelRight,
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Message } from "@/types";

const transformMessages = (raw: unknown): Message[] => {
  const { comments } = raw as { comments: { id: number; body: string }[] };
  const chatTexts = [
    "Hi, I recently joined Fit4Life and I'm trying to access my workout plan, but I can't login. Can you help?",
    "Hello Olivia 👋 I'm Michael, your AI customer support assistant. Let's fix this quickly. Could you confirm the email address?",
    "Yes, it's olivia.Mckinsey@gmail.com",
    "Thanks! Looks like your reset wasn't completed. I've sent a new link - please check your inbox.",
    "I see it. resetting now...",
    "Done! I'm logged in. Thanks!",
    "Perfect 🎉 Your plan is ready under \"My Programs\". Since you're starting out, I suggest our Premium Guide - it boosts results and is 20% off here 😊\nwww.Fit4Life.com/Premium",
    "Oh my god 😍 I'll try it ASAP, thank you so much!",
  ];
  const times = ["23:08", "23:08", "23:16", "23:16", "23:17", "23:20", "23:20", "23:23"];
  return chatTexts.map((text, i) => ({
    id: comments[i]?.id ?? i + 1,
    text,
    time: times[i],
    isOutgoing: [1, 3, 6].includes(i),
    status: [1, 3, 6].includes(i) ? ("read" as const) : undefined,
  }));
};

function ChatSkeleton() {
  return (
    <div className="flex-1 flex flex-col w-full">
      <div className="px-4 md:px-6 py-3.5 border-b"><Skeleton className="h-5 w-32" /></div>
      <div className="flex-1 p-4 md:p-6 flex flex-col gap-4">
        <div className="flex justify-center mb-2"><Skeleton className="h-6 w-28 rounded-full" /></div>
        {[
          { s: "start", w: "w-[70%] md:w-[260px]" }, { s: "end", w: "w-[65%] md:w-[240px]" },
          { s: "start", w: "w-[50%] md:w-[200px]" }, { s: "end", w: "w-[70%] md:w-[280px]" },
          { s: "start", w: "w-[40%] md:w-[160px]" }, { s: "start", w: "w-[45%] md:w-[180px]" },
          { s: "end", w: "w-[75%] md:w-[300px]" }, { s: "start", w: "w-[55%] md:w-[220px]" },
        ].map((m, i) => (
          <div key={i} className={`flex flex-col gap-1 ${m.s === "end" ? "self-end items-end" : "self-start"}`}>
            <Skeleton className="h-2.5 w-9" />
            <Skeleton className={`h-12 ${m.w} rounded-2xl`} />
          </div>
        ))}
      </div>
      <div className="px-4 md:px-6 py-4 border-t"><Skeleton className="h-11 w-full rounded-xl" /></div>
    </div>
  );
}

interface Props {
  onBack: () => void;
  onShowDetails: () => void;
}

/** Chat area — responsive with back button on mobile, matching Figma messages */
export default function ChatArea({ onBack, onShowDetails }: Props) {
  const [inputVal, setInputVal] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  const transform = useCallback(transformMessages, []);
  const { data: messages, loading } = useApi<Message[]>(
    "https://dummyjson.com/comments?limit=8",
    transform,
    600,
  );

  useEffect(() => {
    if (messages) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  if (loading) return <ChatSkeleton />;

  return (
    <div className="flex-1 flex flex-col bg-card min-w-0 w-full animate-section-reveal">
      {/* Header */}
      <div className="flex items-center justify-between px-3 md:px-6 py-3 border-b shrink-0">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="size-8 md:hidden" onClick={onBack}><ArrowLeft className="size-4" /></Button>
          <h2 className="text-sm font-semibold">Olivia Mckinsey</h2>
        </div>
        <div className="flex gap-0.5">
          {[MoreVertical, Moon, Copy].map((Icon, i) => (
            <Button key={i} variant="ghost" size="icon" className="size-8"><Icon className="size-4" /></Button>
          ))}
          <Button variant="ghost" size="icon" className="size-8 xl:hidden" onClick={onShowDetails}><PanelRight className="size-4" /></Button>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1">
        <div className="px-3 md:px-6 py-4 md:py-6 flex flex-col gap-3">
          <div className="flex justify-center mb-2">
            <span className="bg-muted text-muted-foreground text-xs font-medium px-4 py-1.5 rounded-full">28 August 2025</span>
          </div>
          {(messages || []).map((msg) => (
            <div key={msg.id} className={`flex flex-col max-w-[85%] md:max-w-[65%] ${msg.isOutgoing ? "self-end items-end" : "self-start items-start"}`}>
              <div className={`flex items-end gap-1.5 ${msg.isOutgoing ? "flex-row-reverse" : ""}`}>
                {msg.isOutgoing && msg.status === "read" && <CheckCheck className="size-3.5 text-blue-400 shrink-0 mb-1" />}
                <div className={`px-3.5 py-2.5 rounded-2xl leading-relaxed ${msg.isOutgoing ? "bg-gradient-to-br from-amber-400 to-orange-400 text-gray-900 rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"}`}>
                  <p className="m-0 text-[13px] whitespace-pre-wrap break-words">{msg.text}</p>
                </div>
              </div>
              <span className="text-[11px] text-muted-foreground mt-1 px-1">{msg.time}</span>
            </div>
          ))}
          <div ref={endRef} />
        </div>
      </ScrollArea>

      {/* Input */}
      <div className="border-t px-3 md:px-6 pt-3 pb-3 shrink-0">
        <Input placeholder="Type something...." value={inputVal} onChange={(e) => setInputVal(e.target.value)} className="mb-2 h-10 rounded-xl text-[13px]" />
        <div className="flex justify-between items-center">
          <div className="flex gap-0.5">
            {[ImageIcon, Video, FileText, Smile, Pen].map((Icon, i) => (
              <Button key={i} variant="ghost" size="icon" className="size-8 text-muted-foreground"><Icon className="size-4" /></Button>
            ))}
          </div>
          <div className="flex gap-0.5">
            {[Sparkles, Mic].map((Icon, i) => (
              <Button key={i} variant="ghost" size="icon" className="size-8 text-muted-foreground"><Icon className="size-4" /></Button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
