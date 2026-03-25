import type { User, Ticket } from "@/types";

// ── Les utilisateurs de test ──
export const MOCK_USERS: User[] = [
  {
    id: "client-1",
    name: "Alice Martin",
    email: "alice@example.com",
    role: "client",
    createdAt: "2024-01-10T08:00:00Z",
  },
  {
    id: "agent-1",
    name: "Sara Bensalem",
    email: "sara@support.com",
    role: "agent",
    createdAt: "2024-01-01T09:00:00Z",
  },
  {
    id: "admin-1",
    name: "Nadia Mansouri",
    email: "nadia@admin.com",
    role: "admin",
    createdAt: "2024-01-01T08:00:00Z",
  },
];

// ── Les tickets de test ──
export const MOCK_TICKETS: Ticket[] = [
  {
    id: "TKT-001",
    title: "Impossible de se connecter à mon compte",
    description: "Depuis hier soir, je n'arrive plus à me connecter.",
    status: "in_progress",
    priority: "high",
    category: "technical",
    clientId: "client-1",
    clientName: "Alice Martin",
    agentId: "agent-1",
    agentName: "Sara Bensalem",
    createdAt: "2024-06-01T09:00:00Z",
    updatedAt: "2024-06-01T11:00:00Z",
    slaDeadline: "2024-06-01T17:00:00Z",
    slaBreached: false,
    isEscalated: false,
    messages: [
      {
        id: "msg-1",
        ticketId: "TKT-001",
        authorId: "client-1",
        authorName: "Alice Martin",
        authorRole: "client",
        content: "Bonjour, je n'arrive plus à me connecter depuis hier soir.",
        createdAt: "2024-06-01T09:00:00Z",
      },
      {
        id: "msg-2",
        ticketId: "TKT-001",
        authorId: "agent-1",
        authorName: "Sara Bensalem",
        authorRole: "agent",
        content: "Bonjour Alice, essayez de réinitialiser votre mot de passe.",
        createdAt: "2024-06-01T11:00:00Z",
      },
    ],
  },
  {
    id: "TKT-002",
    title: "Erreur de facturation sur ma dernière facture",
    description: "J'ai été facturé deux fois pour le même abonnement en mai.",
    status: "new",
    priority: "medium",
    category: "billing",
    clientId: "client-1",
    clientName: "Alice Martin",
    createdAt: "2024-06-02T14:00:00Z",
    updatedAt: "2024-06-02T14:00:00Z",
    slaDeadline: "2024-06-03T14:00:00Z",
    slaBreached: false,
    isEscalated: false,
    messages: [
      {
        id: "msg-3",
        ticketId: "TKT-002",
        authorId: "client-1",
        authorName: "Alice Martin",
        authorRole: "client",
        content: "J'ai été facturé deux fois en mai. Veuillez corriger cela.",
        createdAt: "2024-06-02T14:00:00Z",
      },
    ],
  },
  {
    id: "TKT-003",
    title: "Application mobile plante au démarrage",
    description: "L'application crash immédiatement sur mon iPhone 13.",
    status: "new",
    priority: "critical",
    category: "technical",
    clientId: "client-1",
    clientName: "Alice Martin",
    createdAt: "2024-06-02T08:00:00Z",
    updatedAt: "2024-06-02T08:00:00Z",
    slaDeadline: "2024-06-02T12:00:00Z",
    slaBreached: true,
    isEscalated: true,
    messages: [
      {
        id: "msg-4",
        ticketId: "TKT-003",
        authorId: "client-1",
        authorName: "Alice Martin",
        authorRole: "client",
        content: "L'app crash tout le temps depuis la mise à jour.",
        createdAt: "2024-06-02T08:00:00Z",
      },
    ],
  },
];

// ── Fonctions utilitaires ──
export function getTicketById(id: string) {
  return MOCK_TICKETS.find((t) => t.id === id);
}

export function getTicketsByClient(clientId: string) {
  return MOCK_TICKETS.filter((t) => t.clientId === clientId);
}

export function getTicketsByAgent(agentId: string) {
  return MOCK_TICKETS.filter((t) => t.agentId === agentId);
}