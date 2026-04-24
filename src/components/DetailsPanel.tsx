"use client";

import { useState, useCallback } from "react";
import { PanelRightOpen, ChevronDown, Plus, Eye, X } from "lucide-react";
import { useApi } from "@/hooks/useApi";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";

interface ContactData {
  firstName: string; lastName: string; phone: string;
  email: string; image: string; company: { name: string; title: string };
}

const transformContact = (raw: unknown): ContactData => {
  const u = raw as ContactData;
  return { firstName: u.firstName, lastName: u.lastName, phone: u.phone, email: u.email, image: u.image, company: u.company };
};

function DetailsSkeleton() {
  return (
    <div className="p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between"><Skeleton className="h-5 w-14" /><Skeleton className="size-8 rounded-md" /></div>
      <Separator className="my-1" />
      <Skeleton className="h-4 w-20" />
      {[1, 2].map((i) => <div key={i} className="flex justify-between py-1"><Skeleton className="h-3 w-16" /><Skeleton className="h-3 w-24" /></div>)}
      <Separator className="my-1" />
      <Skeleton className="h-4 w-24" />
      {[1, 2, 3, 4].map((i) => <div key={i} className="flex justify-between py-1"><Skeleton className="h-3 w-20" /><Skeleton className="h-3 w-28" /></div>)}
      <Separator className="my-1" />
      <Skeleton className="h-4 w-24" />
      <div className="flex gap-2"><Skeleton className="h-6 w-20 rounded-full" /><Skeleton className="h-6 w-16 rounded-full" /></div>
      <Separator className="my-1" />
      <Skeleton className="h-4 w-12" />
      <Skeleton className="h-16 w-full rounded-xl" />
    </div>
  );
}

interface Props { onClose: () => void }

/** Details panel — responsive, closable on mobile/tablet */
export default function DetailsPanel({ onClose }: Props) {
  const [chatOpen, setChatOpen] = useState(true);
  const [contactOpen, setContactOpen] = useState(true);
  const [notesOpen, setNotesOpen] = useState(true);
  const [chatsOpen, setChatsOpen] = useState(true);

  const transform = useCallback(transformContact, []);
  const { data: contact, loading } = useApi<ContactData>(
    "https://dummyjson.com/users/2?select=firstName,lastName,phone,email,image,company",
    transform,
    800,
  );

  const sectionTrigger = "w-full justify-between h-8 text-xs font-semibold px-1";

  return (
    <div className="w-full md:w-[320px] border-l bg-card flex flex-col shrink-0 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b shrink-0">
        <h2 className="text-sm font-semibold">Details</h2>
        <div className="flex gap-0.5">
          <Button variant="ghost" size="icon" className="size-7"><PanelRightOpen className="size-4" /></Button>
          <Button variant="ghost" size="icon" className="size-7 xl:hidden" onClick={onClose}><X className="size-4" /></Button>
        </div>
      </div>

      {loading ? (
        <DetailsSkeleton />
      ) : contact ? (
        <ScrollArea className="flex-1 animate-section-reveal">
          <div className="p-4 space-y-1">
            {/* Chat Data */}
            <Collapsible open={chatOpen} onOpenChange={setChatOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className={sectionTrigger}>Chat Data <ChevronDown className={`size-3.5 transition-transform ${chatOpen ? "" : "-rotate-90"}`} /></Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-1 pb-2 space-y-0.5">
                {[["Assignee", "James West"], ["Team", "Sales Team"]].map(([l, v]) => (
                  <div key={l} className="flex justify-between items-center py-1.5">
                    <span className="text-xs text-muted-foreground">{l}</span>
                    <span className="text-xs font-medium">{v}</span>
                  </div>
                ))}
              </CollapsibleContent>
            </Collapsible>

            <Separator />

            {/* Contact Data — from API */}
            <Collapsible open={contactOpen} onOpenChange={setContactOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className={sectionTrigger}>Contact Data <ChevronDown className={`size-3.5 transition-transform ${contactOpen ? "" : "-rotate-90"}`} /></Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-1 pb-2 space-y-0.5">
                {[
                  ["First Name", contact.firstName],
                  ["Last Name", contact.lastName],
                  ["Phone number", contact.phone],
                  ["Email", contact.email],
                ].map(([l, v]) => (
                  <div key={l} className="flex justify-between items-center py-1.5">
                    <span className="text-xs text-muted-foreground">{l}</span>
                    <span className="text-xs font-medium text-right max-w-[60%] truncate">{v}</span>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="h-6 text-xs gap-1.5 px-1 text-muted-foreground">
                  <Eye className="size-3.5" /> See all
                </Button>
              </CollapsibleContent>
            </Collapsible>

            <Separator />

            {/* Labels */}
            <div className="px-1 py-2.5">
              <p className="text-xs font-semibold mb-2">Contact Labels</p>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-orange-100 text-orange-700 border-orange-300 hover:bg-orange-200 dark:bg-orange-950 dark:text-orange-300 rounded-full text-xs px-3 py-0.5">Closed Won</Badge>
                <Badge className="bg-teal-100 text-teal-700 border-teal-300 hover:bg-teal-200 dark:bg-teal-950 dark:text-teal-300 rounded-full text-xs px-3 py-0.5">Chicago</Badge>
                <Button variant="outline" size="icon" className="size-6 rounded-full border-dashed"><Plus className="size-3" /></Button>
              </div>
            </div>

            <Separator />

            {/* Notes */}
            <Collapsible open={notesOpen} onOpenChange={setNotesOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className={sectionTrigger}>Notes <ChevronDown className={`size-3.5 transition-transform ${notesOpen ? "" : "-rotate-90"}`} /></Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-1 pb-2 space-y-2">
                <Input placeholder="Add a note" className="h-8 text-xs" />
                <div className="bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900/40 dark:to-yellow-800/30 px-3.5 py-2.5 rounded-xl text-xs leading-relaxed">
                  Strong potential for future upgrades
                </div>
              </CollapsibleContent>
            </Collapsible>

            <Separator />

            {/* Other Chats */}
            <Collapsible open={chatsOpen} onOpenChange={setChatsOpen}>
              <CollapsibleTrigger asChild>
                <Button variant="ghost" size="sm" className={sectionTrigger}>Other Chats <ChevronDown className={`size-3.5 transition-transform ${chatsOpen ? "" : "-rotate-90"}`} /></Button>
              </CollapsibleTrigger>
              <CollapsibleContent className="px-1 pb-2">
                <div className="flex items-start gap-2.5 py-2">
                  <Avatar className="size-7">
                    <AvatarFallback className="bg-red-500 text-white text-[10px] font-semibold">F</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="text-xs font-medium">Fit4Life</span>
                      <span className="text-[11px] text-muted-foreground">09/08/25</span>
                    </div>
                    <p className="text-xs text-muted-foreground m-0">On my way!</p>
                  </div>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </ScrollArea>
      ) : null}
    </div>
  );
}
