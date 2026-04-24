/** Shared type definitions for the BOXpad inbox application */

export interface ApiUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  image: string;
}

export interface Message {
  id: number;
  text: string;
  time: string;
  isOutgoing: boolean;
  status?: "sent" | "delivered" | "read";
}

export interface ChatConversation {
  id: number;
  name: string;
  initial: string;
  avatarColor: string;
  lastMessage: string;
  time: string;
}

export interface SidebarUser {
  id: number;
  name: string;
  initial: string;
  color: string;
  count?: number;
}

export type AppPhase = "loading" | "ready";
