"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, UserCheck } from "lucide-react";
import { AppLayout } from "@/components/layout/app-layout";
import { StatusBadge, PriorityBadge, SLABadge } from "@/components/ui/badges";
import { getTicketById, MOCK_USERS } from "@/lib/mock-data";
import type { TicketStatus } from "@/types";

export default function AdminTicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const ticket = getTicketById(id);

  const agents = MOCK_USERS.filter((u) => u.role === "agent");

  const [selectedAgent, setSelectedAgent] = useState(ticket?.agentId ?? "");
  const [status, setStatus] = useState<TicketStatus>(ticket?.status ?? "new");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleAssign = async () => {
    setIsSaving(true);
    // TODO: PATCH /api/tickets/:id { agentId: selectedAgent, status }
    await new Promise((r) => setTimeout(r, 700));
    setIsSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!ticket) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-gray-500">Ticket introuvable</p>
          <Link href="/admin/tickets" className="text-blue-600 text-sm mt-2 inline-block hover:underline">
            ← Retour aux tickets
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>

      {/* Retour */}
      <Link
        href="/admin/tickets"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour aux tickets
      </Link>

      <div className="grid grid-cols-3 gap-5">

        {/* Colonne gauche — Détail + Messages */}
        <div className="col-span-2 space-y-4">

          {/* Titre */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-400 font-mono mb-1">{ticket.id}</p>
            <h1 className="text-xl font-bold text-gray-900">{ticket.title}</h1>
            <p className="text-sm text-gray-500 mt-2">{ticket.description}</p>
          </div>

          {/* Messages */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">
                Conversation ({ticket.messages.length})
              </h2>
            </div>
            <div className="p-5 space-y-4">
              {ticket.messages.map((msg) => {
                const isAgent = msg.authorRole === "agent";
                return (
                  <div key={msg.id} className="flex gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      isAgent ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
                    }`}>
                      {msg.authorName.charAt(0)}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm font-medium text-gray-700">{msg.authorName}</span>
                        <span className={`text-xs px-2 py-0.5 rounded font-medium ${
                          isAgent ? "bg-blue-50 text-blue-600" : "bg-gray-100 text-gray-500"
                        }`}>
                          {isAgent ? "Agent" : "Client"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-700 bg-gray-50 rounded-xl px-4 py-2.5">
                        {msg.content}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Colonne droite — Infos + Assignation */}
        <div className="space-y-4">

          {/* Détails */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Détails</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Statut</span>
                <StatusBadge status={status} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Priorité</span>
                <PriorityBadge priority={ticket.priority} />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">SLA</span>
                <SLABadge
                  slaBreached={ticket.slaBreached}
                  slaDeadline={ticket.slaDeadline}
                />
              </div>
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500 mb-1">Client</p>
                <p className="text-sm font-medium text-gray-700">{ticket.clientName}</p>
              </div>
            </div>
          </div>

          {/* Assignation */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-blue-600" />
              Assignation
            </h3>

            {/* Succès */}
            {saved && (
              <div className="text-xs text-green-600 bg-green-50 border border-green-200 rounded-lg px-3 py-2 mb-3">
                ✓ Ticket mis à jour avec succès
              </div>
            )}

            {/* Changer statut */}
            <div className="mb-3">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Statut
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TicketStatus)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="new">Nouveau</option>
                <option value="in_progress">En cours</option>
                <option value="resolved">Résolu</option>
                <option value="closed">Fermé</option>
              </select>
            </div>

            {/* Assigner agent */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-gray-500 mb-1.5">
                Assigner à un agent
              </label>
              <select
                value={selectedAgent}
                onChange={(e) => setSelectedAgent(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">— Non assigné —</option>
                {agents.map((agent) => (
                  <option key={agent.id} value={agent.id}>
                    {agent.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleAssign}
              disabled={isSaving}
              className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <UserCheck className="w-4 h-4" />
              {isSaving ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>

        </div>
      </div>
    </AppLayout>
  );
}