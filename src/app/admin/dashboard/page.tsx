"use client";

import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from "recharts";
import {
  Ticket, Clock, AlertTriangle, CheckCircle,
  TrendingUp, Users, Timer, Activity
} from "lucide-react";
import { MOCK_TICKETS, MOCK_USERS } from "@/lib/mock-data";

// ── Données ──────────────────────────────────────────────────
const weeklyTrend = [
  { jour: "Lun", ouverts: 4, résolus: 2 },
  { jour: "Mar", ouverts: 6, résolus: 5 },
  { jour: "Mer", ouverts: 3, résolus: 4 },
  { jour: "Jeu", ouverts: 8, résolus: 6 },
  { jour: "Ven", ouverts: 5, résolus: 7 },
  { jour: "Sam", ouverts: 2, résolus: 3 },
  { jour: "Dim", ouverts: 1, résolus: 2 },
];

const monthlyTrend = [
  { mois: "Jan", tickets: 32, résolus: 28 },
  { mois: "Fév", tickets: 45, résolus: 40 },
  { mois: "Mar", tickets: 38, résolus: 35 },
  { mois: "Avr", tickets: 52, résolus: 48 },
  { mois: "Mai", tickets: 41, résolus: 38 },
  { mois: "Jun", tickets: 60, résolus: 55 },
];

const ticketsByStatus = [
  { name: "Nouveau",  value: MOCK_TICKETS.filter(t => t.status === "new").length,         color: "#6366f1" },
  { name: "En cours", value: MOCK_TICKETS.filter(t => t.status === "in_progress").length,  color: "#f59e0b" },
  { name: "Résolu",   value: MOCK_TICKETS.filter(t => t.status === "resolved").length,     color: "#10b981" },
  { name: "Fermé",    value: MOCK_TICKETS.filter(t => t.status === "closed").length,       color: "#6b7280" },
];

const ticketsByCategory = [
  { name: "Technique",   value: 45 },
  { name: "Facturation", value: 25 },
  { name: "Général",     value: 20 },
  { name: "Autre",       value: 10 },
];

const agentPerformance = [
  { name: "Sara Bensalem", résolus: 24, enCours: 3, tempsM: 4.2 },
  { name: "Agent 2",       résolus: 18, enCours: 5, tempsM: 6.1 },
  { name: "Agent 3",       résolus: 31, enCours: 2, tempsM: 3.8 },
];

// ── KPI Card ─────────────────────────────────────────────────
function KpiCard({ title, value, subtitle, icon: Icon, bg, text, trend }: {
  title: string; value: string | number; subtitle: string;
  icon: React.ElementType; bg: string; text: string; trend?: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">{title}</p>
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${bg}`}>
          <Icon className={`w-4 h-4 ${text}`} />
        </div>
      </div>
      <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
      <p className="text-xs text-gray-400">{subtitle}</p>
      {trend && (
        <p className="text-xs text-green-500 font-medium mt-2 flex items-center gap-1">
          <TrendingUp className="w-3 h-3" /> {trend}
        </p>
      )}
    </div>
  );
}

// ── Section titre ─────────────────────────────────────────────
function SectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="mb-4">
      <h3 className="font-semibold text-gray-900 text-sm">{title}</h3>
      <p className="text-xs text-gray-400">{subtitle}</p>
    </div>
  );
}

export default function AdminDashboardPage() {
  const total    = MOCK_TICKETS.length;
  const open     = MOCK_TICKETS.filter(t => t.status === "new" || t.status === "in_progress").length;
  const breached = MOCK_TICKETS.filter(t => t.slaBreached).length;
  const resolved = MOCK_TICKETS.filter(t => t.status === "resolved" || t.status === "closed").length;
  const rate     = total > 0 ? Math.round((resolved / total) * 100) : 0;

  return (
    <AppLayout>
      <PageHeader
        title="Dashboard analytique"
        subtitle="Supervision en temps réel — Plateforme ServiceDesk"
      />

      {/* ── KPI ligne 1 ── */}
      <div className="grid grid-cols-4 gap-4 mb-4">
        <KpiCard title="Total tickets"    value={total}    subtitle="Tous les tickets"         icon={Ticket}       bg="bg-blue-50"   text="text-blue-600"   trend="+12% ce mois" />
        <KpiCard title="Tickets ouverts"  value={open}     subtitle="Nouveau + En cours"       icon={Clock}        bg="bg-amber-50"  text="text-amber-600" />
        <KpiCard title="SLA dépassés"     value={breached} subtitle="Nécessitent attention"    icon={AlertTriangle} bg="bg-red-50"   text="text-red-600" />
        <KpiCard title="Taux résolution"  value={`${rate}%`} subtitle="Résolu + Fermé"         icon={CheckCircle}  bg="bg-green-50"  text="text-green-600" trend="↑ 8% vs S. passée" />
      </div>

      {/* ── KPI ligne 2 ── */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        <KpiCard title="Temps moyen"       value="4.5h"  subtitle="Délai moyen résolution"  icon={Timer}       bg="bg-purple-50"  text="text-purple-600" />
        <KpiCard title="Agents actifs"     value={MOCK_USERS.filter(u => u.role === "agent").length} subtitle="Agents disponibles" icon={Users} bg="bg-teal-50" text="text-teal-600" />
        <KpiCard title="Créés aujourd'hui" value="7"     subtitle="Nouveaux tickets"         icon={Activity}    bg="bg-indigo-50"  text="text-indigo-600" trend="+3 vs hier" />
        <KpiCard title="Satisfaction"      value="94%"   subtitle="Score client moyen"       icon={TrendingUp}  bg="bg-pink-50"    text="text-pink-600"   trend="↑ 2% ce mois" />
      </div>

      {/* ── Graphiques ligne 1 ── */}
      <div className="grid grid-cols-3 gap-5 mb-5">

        {/* Tendance hebdomadaire */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <SectionTitle title="Tendance hebdomadaire" subtitle="Tickets ouverts vs résolus cette semaine" />
          <ResponsiveContainer width="100%" height={210}>
            <AreaChart data={weeklyTrend}>
              <defs>
                <linearGradient id="gOuverts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gResolus" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#10b981" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="jour" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="ouverts" name="Ouverts" stroke="#3b82f6" fill="url(#gOuverts)" strokeWidth={2} />
              <Area type="monotone" dataKey="résolus" name="Résolus" stroke="#10b981" fill="url(#gResolus)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Répartition par statut */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <SectionTitle title="Par statut" subtitle="Distribution actuelle des tickets" />
          <ResponsiveContainer width="100%" height={210}>
            <PieChart>
              <Pie data={ticketsByStatus} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={3} dataKey="value">
                {ticketsByStatus.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
              <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Graphiques ligne 2 ── */}
      <div className="grid grid-cols-3 gap-5 mb-5">

        {/* Évolution mensuelle */}
        <div className="col-span-2 bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <SectionTitle title="Évolution mensuelle" subtitle="Volume de tickets sur les 6 derniers mois" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="mois" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend iconSize={10} wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="tickets" name="Créés"   fill="#6366f1" radius={[4,4,0,0]} />
              <Bar dataKey="résolus" name="Résolus" fill="#10b981" radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Par catégorie */}
        <div className="bg-white rounded-xl border border-gray-100 p-5 shadow-sm">
          <SectionTitle title="Par catégorie" subtitle="Répartition des demandes" />
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={ticketsByCategory} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis type="number" tick={{ fontSize: 11 }} unit="%" domain={[0, 50]} />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={80} />
              <Tooltip formatter={(v) => `${v}%`} />
              <Bar dataKey="value" name="%" radius={[0,6,6,0]}>
                {ticketsByCategory.map((_, i) => (
                  <Cell key={i} fill={["#3b82f6","#f59e0b","#10b981","#6366f1"][i]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Performance agents ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-100">
          <h3 className="font-semibold text-gray-900 text-sm">Performance des agents</h3>
          <p className="text-xs text-gray-400 mt-0.5">Tickets résolus, en cours et temps moyen de résolution</p>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100 text-left">
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Agent</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Résolus</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">En cours</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Temps moyen</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Taux</th>
            </tr>
          </thead>
          <tbody>
            {agentPerformance.map((agent, i) => (
              <tr key={i} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm flex-shrink-0">
                      {agent.name.charAt(0)}
                    </div>
                    <span className="font-medium text-gray-700">{agent.name}</span>
                  </div>
                </td>
                <td className="px-5 py-4">
                  <span className="font-semibold text-green-600">{agent.résolus}</span>
                </td>
                <td className="px-5 py-4">
                  <span className="font-semibold text-amber-500">{agent.enCours}</span>
                </td>
                <td className="px-5 py-4 text-gray-500">{agent.tempsM}h</td>
                <td className="px-5 py-4 w-40">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                      <div
                        className="bg-blue-500 h-1.5 rounded-full transition-all"
                        style={{ width: `${Math.min((agent.résolus / 35) * 100, 100)}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-400 w-8 text-right">
                      {Math.round((agent.résolus / 35) * 100)}%
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </AppLayout>
  );
}