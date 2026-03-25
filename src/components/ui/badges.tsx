import type { TicketStatus, TicketPriority } from "@/types";

const STATUS_STYLES: Record<TicketStatus, string> = {
  new: "bg-blue-100 text-blue-700",
  in_progress: "bg-amber-100 text-amber-700",
  resolved: "bg-green-100 text-green-700",
  closed: "bg-gray-100 text-gray-600",
};

const STATUS_LABELS: Record<TicketStatus, string> = {
  new: "Nouveau",
  in_progress: "En cours",
  resolved: "Résolu",
  closed: "Fermé",
};

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  critical: "bg-red-100 text-red-700",
  high: "bg-orange-100 text-orange-700",
  medium: "bg-yellow-100 text-yellow-700",
  low: "bg-slate-100 text-slate-600",
};

const PRIORITY_LABELS: Record<TicketPriority, string> = {
  critical: "Critique",
  high: "Haute",
  medium: "Moyenne",
  low: "Basse",
};

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_STYLES[status]}`}>
      {STATUS_LABELS[status]}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITY_STYLES[priority]}`}>
      {PRIORITY_LABELS[priority]}
    </span>
  );
}

export function SLABadge({ slaBreached, slaDeadline }: { slaBreached: boolean; slaDeadline: string }) {
  if (slaBreached) {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
        <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
        SLA Dépassé
      </span>
    );
  }

  const deadline = new Date(slaDeadline);
  const now = new Date();
  const diffHours = Math.floor((deadline.getTime() - now.getTime()) / 3600000);
  const isUrgent = diffHours < 2;

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${isUrgent ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${isUrgent ? "bg-orange-500 animate-pulse" : "bg-green-500"}`} />
      {diffHours > 0 ? `${diffHours}h restant` : "Moins d'1h"}
    </span>
  );
}