"use client";

import { useState } from "react";
import Link from "next/link";
import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import { StatusBadge, PriorityBadge, SLABadge } from "@/components/ui/badges";
import { MOCK_TICKETS } from "@/lib/mock-data";
import { Search, AlertTriangle } from "lucide-react";

export default function AdminTicketsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const tickets = MOCK_TICKETS.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) &&
        !t.id.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <AppLayout>
      <PageHeader title="Tous les tickets" subtitle={`${tickets.length} ticket(s) au total`} />

      <div className="flex gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher par titre ou ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-gray-400"
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">Tous les statuts</option>
          <option value="new">Nouveau</option>
          <option value="in_progress">En cours</option>
          <option value="resolved">Résolu</option>
          <option value="closed">Fermé</option>
        </select>
        <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
          <option value="all">Toutes les priorités</option>
          <option value="critical">Critique</option>
          <option value="high">Haute</option>
          <option value="medium">Moyenne</option>
          <option value="low">Basse</option>
        </select>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50 text-left">
              <th className="px-4 py-3 font-medium text-gray-500">ID</th>
              <th className="px-4 py-3 font-medium text-gray-500">Titre</th>
              <th className="px-4 py-3 font-medium text-gray-500">Client</th>
              <th className="px-4 py-3 font-medium text-gray-500">Agent</th>
              <th className="px-4 py-3 font-medium text-gray-500">Statut</th>
              <th className="px-4 py-3 font-medium text-gray-500">Priorité</th>
              <th className="px-4 py-3 font-medium text-gray-500">SLA</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-12 text-center text-gray-400">Aucun ticket trouvé</td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr key={ticket.id} className={`border-b border-gray-50 hover:bg-gray-50 transition-colors ${ticket.slaBreached ? "bg-red-50/30" : ""}`}>
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">{ticket.id}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      {ticket.slaBreached && <AlertTriangle className="w-3.5 h-3.5 text-red-500 flex-shrink-0" />}
                      <Link href={`/admin/tickets/${ticket.id}`} className="font-medium text-gray-900 hover:text-blue-600 hover:underline">
                        {ticket.title}
                      </Link>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{ticket.clientName}</td>
                  <td className="px-4 py-3">
                    {ticket.agentName
                      ? <span className="text-gray-700">{ticket.agentName}</span>
                      : <span className="text-gray-400 italic text-xs">Non assigné</span>
                    }
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={ticket.status} /></td>
                  <td className="px-4 py-3"><PriorityBadge priority={ticket.priority} /></td>
                  <td className="px-4 py-3"><SLABadge slaBreached={ticket.slaBreached} slaDeadline={ticket.slaDeadline} /></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}