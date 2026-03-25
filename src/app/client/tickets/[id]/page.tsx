"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Send } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { AppLayout } from "@/components/layout/app-layout";
import { StatusBadge, PriorityBadge, SLABadge } from "@/components/ui/badges";
import { getTicketById } from "@/lib/mock-data";

export default function ClientTicketDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const ticket = getTicketById(id);

  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setIsSending(true);
    // TODO: POST /api/tickets/:id/messages
    await new Promise((r) => setTimeout(r, 600));
    setMessage("");
    setIsSending(false);
  };

  // Ticket introuvable
  if (!ticket) {
    return (
      <AppLayout>
        <div className="text-center py-20">
          <p className="text-gray-500">Ticket introuvable</p>
          <Link href="/client/tickets" className="text-blue-600 text-sm mt-2 inline-block hover:underline">
            ← Retour à mes tickets
          </Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>

      {/* Retour */}
      <Link
        href="/client/tickets"
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700 mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        Retour à mes tickets
      </Link>

      <div className="grid grid-cols-3 gap-5">

        {/* Colonne gauche — Messages */}
        <div className="col-span-2 space-y-4">

          {/* Titre */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-400 font-mono mb-1">{ticket.id}</p>
            <h1 className="text-xl font-bold text-gray-900">{ticket.title}</h1>
            <p className="text-sm text-gray-500 mt-2">{ticket.description}</p>
          </div>

          {/* Fil de messages */}
          <div className="bg-white rounded-xl border border-gray-200">
            <div className="px-5 py-4 border-b border-gray-100">
              <h2 className="font-semibold text-gray-900">
                Conversation ({ticket.messages.length})
              </h2>
            </div>

            <div className="p-5 space-y-4">
              {ticket.messages.map((msg) => {
                const isMe = msg.authorId === user?.id;
                return (
                  <div key={msg.id} className={`flex gap-3 ${isMe ? "flex-row-reverse" : ""}`}>

                    {/* Avatar */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                      msg.authorRole === "agent" ? "bg-blue-100 text-blue-600" : "bg-gray-100 text-gray-600"
                    }`}>
                      {msg.authorName.charAt(0)}
                    </div>

                    {/* Bulle */}
                    <div className={`max-w-[75%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}>
                      <p className="text-xs text-gray-400">{msg.authorName}</p>
                      <div className={`px-4 py-2.5 rounded-2xl text-sm ${
                        isMe
                          ? "bg-blue-600 text-white rounded-tr-sm"
                          : "bg-gray-100 text-gray-800 rounded-tl-sm"
                      }`}>
                        {msg.content}
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

            {/* Envoi message */}
            {ticket.status !== "closed" && (
              <div className="px-5 pb-5">
                <form onSubmit={handleSend} className="flex gap-3">
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Écrire un message..."
                    className="flex-1 px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    disabled={isSending || !message.trim()}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-blue-700 disabled:opacity-50 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    {isSending ? "..." : "Envoyer"}
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>

        {/* Colonne droite — Infos ticket */}
        <div className="space-y-4">

          {/* Statut & Priorité */}
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="font-semibold text-gray-900 mb-4">Détails</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Statut</span>
                <StatusBadge status={ticket.status} />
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
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">Catégorie</span>
                <span className="text-sm font-medium text-gray-700 capitalize">
                  {ticket.category}
                </span>
              </div>
            </div>
          </div>

          {/* Agent assigné */}
          {ticket.agentName && (
            <div className="bg-white rounded-xl border border-gray-200 p-5">
              <h3 className="font-semibold text-gray-900 mb-3">Agent assigné</h3>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm">
                  {ticket.agentName.charAt(0)}
                </div>
                <p className="text-sm font-medium text-gray-700">{ticket.agentName}</p>
              </div>
            </div>
          )}

        </div>
      </div>
    </AppLayout>
  );
}