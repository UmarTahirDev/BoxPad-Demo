"use client";

import { useState, useCallback } from "react";
import { User, Layers, UserMinus, ChevronDown, Headphones } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { Separator } from "@/components/ui/separator";
import { AVATAR_COLORS } from "@/lib/constants";

interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  image: string;
}

const transformUsers = (raw: unknown) => {
  const { users } = raw as { users: ApiUser[] };
  return users.map((u, i) => ({
    ...u,
    color: AVATAR_COLORS[i % AVATAR_COLORS.length],
    count: Math.random() > 0.5 ? Math.floor(Math.random() * 12) + 1 : 0,
  }));
};

function SidebarSkeleton() {
  return (
    <div className="flex flex-col gap-3 p-4">
      <Skeleton className="h-5 w-16" />
      {[1, 2, 3].map((i) => (
        <div key={i} className="flex items-center gap-2.5">
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-3.5 w-20" />
        </div>
      ))}
      <Skeleton className="h-4 w-14 mt-2" />
      {[1, 2].map((i) => (
        <div key={i} className="flex items-center gap-2.5">
          <Skeleton className="h-4 w-4" />
          <Skeleton className="h-3.5 w-24" />
        </div>
      ))}
      <Skeleton className="h-4 w-12 mt-3" />
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex items-center gap-2.5 mt-1">
          <Skeleton className="h-7 w-7 rounded-full" />
          <Skeleton className="h-3 w-20" />
        </div>
      ))}
    </div>
  );
}

/**
 * Sidebar — fetches users from dummyjson with images.
 * Loads with 0ms delay (first section to appear).
 */
export default function Sidebar() {
  const [teamsOpen, setTeamsOpen] = useState(true);
  const [usersOpen, setUsersOpen] = useState(true);
  const [channelsOpen, setChannelsOpen] = useState(true);

  const transform = useCallback(transformUsers, []);
  const { data: users, loading } = useApi(
    "https://dummyjson.com/users?limit=12&skip=9&select=firstName,lastName,image",
    transform,
    200 /* stagger: first */,
  );

  return (
    <aside className="w-[210px] border-r bg-card flex flex-col shrink-0">
      {loading ? (
        <SidebarSkeleton />
      ) : (
        <ScrollArea className="flex-1 animate-section-reveal">
          <div className="p-3">
            <h2 className="text-sm font-bold text-foreground px-2 mb-2">
              Inbox
            </h2>
            <nav className="flex flex-col gap-0.5">
              <Button
                variant="secondary"
                size="sm"
                className="justify-start gap-2 h-8 text-xs font-medium"
              >
                <User className="size-4" /> My Inbox
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start gap-2 h-8 text-xs"
              >
                <Layers className="size-4" /> All
                <Badge
                  variant="secondary"
                  className="ml-auto text-[10px] h-5 px-1.5"
                >
                  28
                </Badge>
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="justify-start gap-2 h-8 text-xs"
              >
                <UserMinus className="size-4" /> Unassigned
                <Badge
                  variant="secondary"
                  className="ml-auto text-[10px] h-5 px-1.5"
                >
                  5
                </Badge>
              </Button>
            </nav>

            {/* <Separator className="my-2" /> */}
            <div className="my-2" />

            {/* Teams */}
            <Collapsible open={teamsOpen} onOpenChange={setTeamsOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between h-8 text-xs font-semibold"
                >
                  Teams{" "}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${teamsOpen ? "" : "-rotate-90"}`}
                  />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="flex flex-col gap-0.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-2 h-8 text-xs"
                >
                  <Headphones className="size-4" /> Sales
                  <Badge
                    variant="secondary"
                    className="ml-auto text-[10px] h-5 px-1.5"
                  >
                    7
                  </Badge>
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-2 h-8 text-xs"
                >
                  <Headphones className="size-4" /> Customer Support
                  <Badge
                    variant="secondary"
                    className="ml-auto text-[10px] h-5 px-1.5"
                  >
                    16
                  </Badge>
                </Button>
              </CollapsibleContent>
            </Collapsible>

            {/* <Separator className="my-2" /> */}
            <div className="my-2" />

            {/* Users — from API with images */}
            <Collapsible open={usersOpen} onOpenChange={setUsersOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between h-8 text-xs font-semibold"
                >
                  Users{" "}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${usersOpen ? "" : "-rotate-90"}`}
                  />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="flex flex-col gap-0.5 max-h-auto overflow-y-auto">
                {users?.map((user) => (
                  <Button
                    key={user.id}
                    variant="ghost"
                    size="sm"
                    className="justify-start gap-2 h-8 text-xs"
                  >
                    <Avatar className="size-6">
                      <AvatarImage src={user.image} alt={user.firstName} />
                      <AvatarFallback
                        style={{ background: user.color }}
                        className="text-[10px] text-white font-semibold"
                      >
                        {user.firstName[0]}
                      </AvatarFallback>
                    </Avatar>
                    <span className="truncate">
                      {user.firstName} {user.lastName}
                    </span>
                    {user.count > 0 && (
                      <Badge
                        variant="secondary"
                        className="ml-auto text-[10px] h-5 px-1.5"
                      >
                        {user.count}
                      </Badge>
                    )}
                  </Button>
                ))}
              </CollapsibleContent>
            </Collapsible>

            {/* <Separator className="my-2" /> */}
            <div className="my-2" />

            {/* Channels */}
            <Collapsible open={channelsOpen} onOpenChange={setChannelsOpen}>
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full justify-between h-8 text-xs font-semibold"
                >
                  Channels{" "}
                  <ChevronDown
                    className={`size-3.5 transition-transform ${channelsOpen ? "" : "-rotate-90"}`}
                  />
                </Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="flex flex-col gap-0.5">
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-2 h-8 text-xs"
                >
                  <div className="size-2.5 rounded-full bg-red-500 shrink-0" />{" "}
                  Fit4Life
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="justify-start gap-2 h-8 text-xs"
                >
                  <div className="size-2.5 rounded-full bg-blue-500 shrink-0" />{" "}
                  Fit4Life
                </Button>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </ScrollArea>
      )}
    </aside>
  );
}
