"use client";

import { useState, useCallback } from "react";
import {
  Search,
  SlidersHorizontal,
  SquarePen,
  ChevronDown,
} from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AVATAR_COLORS, truncate, randomTime } from "@/lib/constants";

interface ConvUser {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
  email: string;
}
interface Conv {
  id: number;
  name: string;
  initial: string;
  color: string;
  image: string;
  lastMessage: string;
  time: string;
}

const transformConvs = (raw: unknown): Conv[] => {
  const { users } = raw as { users: ConvUser[] };
  const previews = [
    "Oh my god 😍 I'll try it ASAP, thank..",
    "Good Evening, Emily! Hope you are..",
    "Thank you for signing up Frank! If t..",
    "I am sending you the report right a..",
    "Thank you for filling out our survey!",
    "I will update you soon Isabella!",
    "Hello James! Let's collaborate on..",
    "Hi Katherine, looking forward to our..",
    "Hey Lucas! Ready for the holiday..",
  ];
  return users.map((u, i) => ({
    id: u.id,
    name: `${u.firstName} ${u.lastName}`,
    initial: u.firstName[0],
    color: AVATAR_COLORS[i % AVATAR_COLORS.length],
    image: u.image,
    lastMessage:
      previews[i] ||
      truncate(`Hi ${u.firstName}! Thanks for reaching out...`, 36),
    time: i === users.length - 1 ? "Yesterday" : randomTime(i),
  }));
};

function ChatListSkeleton() {
  return (
    <div className="flex flex-col w-full">
      <div className="p-3.5 border-b">
        <Skeleton className="h-5 w-28" />
      </div>
      <div className="px-3 pt-3 pb-2">
        <Skeleton className="h-9 w-full rounded-lg" />
      </div>
      <div className="flex justify-between px-4 pb-2">
        <Skeleton className="h-3.5 w-14" />
        <Skeleton className="h-3.5 w-14" />
      </div>
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="flex items-center gap-3 px-4 py-3">
          <Skeleton className="size-10 rounded-full shrink-0" />
          <div className="flex-1 space-y-1.5">
            <div className="flex justify-between">
              <Skeleton className="h-3.5 w-24" />
              <Skeleton className="h-3 w-10" />
            </div>
            <Skeleton className="h-3 w-40" />
          </div>
        </div>
      ))}
    </div>
  );
}

interface Props {
  activeId: number;
  onSelect: (id: number) => void;
}

/** Chat list — responsive, full width on mobile */
export default function ChatList({ activeId, onSelect }: Props) {
  const [search, setSearch] = useState("");
  const transform = useCallback(transformConvs, []);
  const { data: convs, loading } = useApi<Conv[]>(
    "https://dummyjson.com/users?limit=10&select=firstName,lastName,image,email",
    transform,
    400,
  );

  const filtered = (convs || []).filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="w-full md:w-[300px] border-r bg-card flex flex-col shrink-0 overflow-hidden">
      {loading ? (
        <ChatListSkeleton />
      ) : (
        <div className="flex flex-col flex-1 animate-section-reveal overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b">
            <h2 className="text-sm font-semibold">Michael Johnson</h2>
            <Button variant="ghost" size="icon" className="size-7">
              <SquarePen className="size-4" />
            </Button>
          </div>

          {/* Search */}
          <div className="flex items-center gap-2 px-3 pt-3 pb-2">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <Input
                placeholder="Search Chat"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 h-9 text-xs"
              />
            </div>
            <Button variant="outline" size="icon" className="size-9 shrink-0">
              <SlidersHorizontal className="size-4" />
            </Button>
          </div>

          {/* Filters */}
          <div className="flex justify-between px-4 pb-2">
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs gap-1 px-2"
            >
              Open <ChevronDown className="size-3" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="h-7 text-xs gap-1 px-2"
            >
              Newest <ChevronDown className="size-3" />
            </Button>
          </div>

          {/* List */}
          <ScrollArea className="flex-1">
            {filtered.map((conv) => (
              <button
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={`flex items-start gap-3 px-4 py-3 w-full text-left transition-colors hover:bg-muted/50
                  ${conv.id === activeId ? "bg-muted border rounded-md m-1" : "border-l-transparent"}`}
              >
                <Avatar className="size-9 shrink-0">
                  <AvatarImage src={conv.image} alt={conv.name} />
                  <AvatarFallback
                    style={{ background: conv.color }}
                    className="text-white font-semibold text-sm"
                  >
                    {conv.initial}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="text-[13px] font-semibold truncate">
                      {conv.name}
                    </span>
                    <span className="text-[11px] text-muted-foreground shrink-0 ml-2">
                      {conv.time}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate m-0">
                    {conv.lastMessage}
                  </p>
                </div>
              </button>
            ))}
          </ScrollArea>
        </div>
      )}
    </div>
  );
}
