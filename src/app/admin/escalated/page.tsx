"use client";

import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import { StatusBadge, PriorityBadge, SLABadge } from "@/components/ui/badges";
import { MOCK_TICKETS } from "@/lib/mock-data";
import { AlertTriangle, Clock } from "lucide-react";

export default function EscalatedTicketsPage() {
  const escalated = MOCK_TICKETS.filter(
    (t) => t.slaBreached || t.priority === "critical"
  );

  return (
    <AppLayout>
      <PageHeader
        title="Tickets escaladés"
        subtitle={`${escalated.length} ticket(s) nécessitent une attention immédiate`}
      />

      {/* Alerte */}
      {escalated.length > 0 && (
        <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 rounded-xl mb-5 text-sm text-red-700">
          <AlertTriangle className="w-5 h-5 flex-shrink-0" />
          <span>
            Ces tickets ont dépassé leur SLA ou sont de priorité critique.
            Une action immédiate est requise.
          </span>
        </div>
      )}

      {/* Liste */}
      <div className="space-y-3">
        {escalated.length === 0 ? (
          <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-400">
            Aucun ticket escaladé
          </div>
        ) : (
          escalated.map((ticket) => (
            <div
              key={ticket.id}
              className="bg-white rounded-xl border border-red-200 p-5"
            >
              <div className="flex items-start justify-between">

                {/* Infos gauche */}
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-mono text-gray-400">{ticket.id}</span>
                    {ticket.slaBreached && (
                      <span className="flex items-center gap-1 text-xs text-red-600 font-medium">
                        <Clock className="w-3 h-3" />
                        SLA dépassé
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1">{ticket.title}</h3>
                  <p className="text-sm text-gray-500 mb-3">{ticket.description}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>Client : <strong className="text-gray-700">{ticket.clientName}</strong></span>
                    <span>Agent : <strong className="text-gray-700">{ticket.agentName ?? "Non assigné"}</strong></span>
                  </div>
                </div>

                {/* Badges droite */}
                <div className="flex flex-col items-end gap-2 ml-4">
                  <StatusBadge status={ticket.status} />
                  <PriorityBadge priority={ticket.priority} />
                  <SLABadge
                    slaBreached={ticket.slaBreached}
                    slaDeadline={ticket.slaDeadline}
                  />
                </div>

              </div>

              {/* Actions admin */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
                <button
                  onClick={() => alert(` Ticket ${ticket.id} escaladé avec succès !`)}
                  className="px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
                >
                   Escalader
                </button>
                <button
                  onClick={() => alert(`Réassignation du ticket ${ticket.id} en cours...`)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                >
                  Réassigner
                </button>
                
                 <a href={`/admin/tickets/${ticket.id}`}
                  className="px-4 py-2 border border-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Voir détail
                </a>
              </div>

            </div>
          ))
        )}
      </div>
    </AppLayout>
  );
}