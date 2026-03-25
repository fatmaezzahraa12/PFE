"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import { StatusBadge, PriorityBadge, SLABadge } from "@/components/ui/badges";
import { MOCK_TICKETS } from "@/lib/mock-data";
import { Search, AlertTriangle, Bell } from "lucide-react";

export default function AgentTicketsPage() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [showNotif, setShowNotif] = useState(true);

  // Tous les tickets de l'agent
  const allTickets = MOCK_TICKETS.filter((t) => t.agentId === user?.id);

  // Compteurs par statut
  const counts = {
    all: allTickets.length,
    new: allTickets.filter(t => t.status === "new").length,
    in_progress: allTickets.filter(t => t.status === "in_progress").length,
    resolved: allTickets.filter(t => t.status === "resolved").length,
    closed: allTickets.filter(t => t.status === "closed").length,
  };

  // Filtrage
  const tickets = allTickets.filter((t) => {
    if (statusFilter !== "all" && t.status !== statusFilter) return false;
    if (priorityFilter !== "all" && t.priority !== priorityFilter) return false;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase())) return false;

    // Filtre par date
    if (dateFilter !== "all") {
      const created = new Date(t.createdAt).getTime();
      const now = Date.now();
      if (dateFilter === "today" && now - created > 1000 * 60 * 60 * 24) return false;
      if (dateFilter === "week"  && now - created > 1000 * 60 * 60 * 24 * 7) return false;
      if (dateFilter === "month" && now - created > 1000 * 60 * 60 * 24 * 30) return false;
    }

    return true;
  });

  const breachedCount = tickets.filter((t) => t.slaBreached).length;
  const newTickets = allTickets.filter(t => t.status === "new").length;

  return (
    <AppLayout>
      <div className="flex items-center justify-between mb-1">
        <PageHeader
          title="Tickets assignés"
          subtitle={`${tickets.length} ticket(s) dans votre file`}
        />

        {/* Cloche notification */}
        <button
          onClick={() => setShowNotif(!showNotif)}
          className="relative p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <Bell className="w-5 h-5 text-gray-600" />
          {newTickets > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">
              {newTickets}
            </span>
          )}
        </button>
      </div>

      {/* Notification */}
      {showNotif && newTickets > 0 && (
        <div className="flex items-center justify-between p-3.5 bg-blue-50 border border-blue-200 rounded-xl mb-4 text-sm text-blue-700">
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4" />
            <span><strong>{newTickets} nouveau(x) ticket(s)</strong> vous ont été assignés</span>
          </div>
          <button onClick={() => setShowNotif(false)} className="text-blue-400 hover:text-blue-600 text-lg leading-none">×</button>
        </div>
      )}

      {/* Compteurs par statut */}
      <div className="grid grid-cols-5 gap-3 mb-5">
        {[
          { label: "Tous",      key: "all",         color: "bg-gray-100 text-gray-700",    active: "bg-gray-700 text-white" },
          { label: "Nouveau",   key: "new",          color: "bg-indigo-50 text-indigo-600", active: "bg-indigo-600 text-white" },
          { label: "En cours",  key: "in_progress",  color: "bg-amber-50 text-amber-600",   active: "bg-amber-500 text-white" },
          { label: "Résolu",    key: "resolved",     color: "bg-green-50 text-green-600",   active: "bg-green-600 text-white" },
          { label: "Fermé",     key: "closed",       color: "bg-gray-50 text-gray-500",     active: "bg-gray-500 text-white" },
        ].map((s) => (
          <button
            key={s.key}
            onClick={() => setStatusFilter(s.key)}
            className={`rounded-xl p-3 text-center transition-all border ${
              statusFilter === s.key
                ? `${s.active} border-transparent shadow-sm`
                : `${s.color} border-gray-100 hover:border-gray-200`
            }`}
          >
            <p className="text-2xl font-bold">{counts[s.key as keyof typeof counts]}</p>
            <p className="text-xs mt-0.5 font-medium">{s.label}</p>
          </button>
        ))}
      </div>

      {/* Alerte SLA */}
      {breachedCount > 0 && (
        <div className="flex items-center gap-2 p-3.5 bg-red-50 border border-red-200 rounded-xl mb-4 text-sm text-red-700">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" />
          <span><strong>{breachedCount} ticket(s)</strong> ont dépassé leur SLA !</span>
        </div>
      )}

      {/* Filtres */}
      <div className="flex gap-3 mb-5">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white placeholder:text-gray-400"
          />
        </div>
        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Toutes les priorités</option>
          <option value="critical">Critique</option>
          <option value="high">Haute</option>
          <option value="medium">Moyenne</option>
          <option value="low">Basse</option>
        </select>
        <select
          value={dateFilter}
          onChange={(e) => setDateFilter(e.target.value)}
          className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">Toutes les dates</option>
          <option value="today">Aujourd'hui</option>
          <option value="week">Cette semaine</option>
          <option value="month">Ce mois</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left bg-gray-50">
              <th className="px-4 py-3 font-medium text-gray-500">ID</th>
              <th className="px-4 py-3 font-medium text-gray-500">Titre</th>
              <th className="px-4 py-3 font-medium text-gray-500">Client</th>
              <th className="px-4 py-3 font-medium text-gray-500">Statut</th>
              <th className="px-4 py-3 font-medium text-gray-500">Priorité</th>
              <th className="px-4 py-3 font-medium text-gray-500">SLA</th>
            </tr>
          </thead>
          <tbody>
            {tickets.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-12 text-center text-gray-400">
                  Aucun ticket trouvé
                </td>
              </tr>
            ) : (
              tickets.map((ticket) => (
                <tr key={ticket.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3 font-mono text-xs text-gray-400">{ticket.id}</td>
                  <td className="px-4 py-3">
                    <Link href={`/agent/tickets/${ticket.id}`} className="font-medium text-gray-900 hover:text-blue-600 hover:underline">
                      {ticket.title}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{ticket.clientName}</td>
                  <td className="px-4 py-3"><StatusBadge status={ticket.status} /></td>
                  <td className="px-4 py-3"><PriorityBadge priority={ticket.priority} /></td>
                  <td className="px-4 py-3">
                    <SLABadge slaBreached={ticket.slaBreached} slaDeadline={ticket.slaDeadline} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}