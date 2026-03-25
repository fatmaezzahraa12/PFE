export type TicketStatus = "new" | "in_progress" | "resolved" | "closed";
export type TicketPriority = "low" | "medium" | "high" | "critical";
export type UserRole = "client" | "agent" | "admin";
export type TicketCategory = "technical" | "billing" | "general" | "other";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}

export interface Message {
  id: string;
  ticketId: string;
  authorId: string;
  authorName: string;
  authorRole: UserRole;
  content: string;
  createdAt: string;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  clientId: string;
  clientName: string;
  agentId?: string;
  agentName?: string;
  createdAt: string;
  updatedAt: string;
  resolvedAt?: string;
  slaDeadline: string;
  slaBreached: boolean;
  isEscalated: boolean;
  messages: Message[];
}

export interface CreateTicketForm {
  title: string;
  description: string;
  priority: TicketPriority;
  category: TicketCategory;
}

export interface TicketFilters {
  status?: TicketStatus | "all";
  priority?: TicketPriority | "all";
  search?: string;
}
//TicketStatus → un ticket peut être : nouveau, en cours, résolu, fermé User → chaque utilisateur a un id, nom, email, rôle Ticket → toutes les infos d'un ticket Message → un message dans le fil de conversation