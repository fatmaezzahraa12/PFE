"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import {
  LayoutDashboard,
  Ticket,
  AlertTriangle,
  Settings,
  LogOut,
  Headphones,
} from "lucide-react";

// ── Navigation selon le rôle ──
const clientNav = [
  { href: "/client/tickets", label: "Mes tickets", icon: Ticket },
];

const agentNav = [
  { href: "/agent/tickets", label: "Tickets assignés", icon: Ticket },
];

const adminNav = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/tickets", label: "Tous les tickets", icon: Ticket },
  { href: "/admin/escalated", label: "Tickets escaladés", icon: AlertTriangle },
  { href: "/admin/sla-settings", label: "Paramétrage SLA", icon: Settings },
];

export function Sidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const navItems =
    user?.role === "admin" ? adminNav :
    user?.role === "agent" ? agentNav :
    clientNav;

  const roleLabel: Record<string, string> = {
    client: "Portail Client",
    agent: "Espace Agent",
    admin: "Administration",
  };

  return (
    <aside className="fixed top-0 left-0 h-screen w-60 bg-gray-900 text-white flex flex-col z-40">

      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-5 border-b border-gray-700">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Headphones className="w-5 h-5 text-white" />
        </div>
        <div>
          <p className="font-bold text-sm">ServiceDesk</p>
          <p className="text-xs text-gray-400">
            {user ? roleLabel[user.role] : ""}
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Utilisateur connecté */}
      <div className="px-3 py-4 border-t border-gray-700 space-y-1">
        {user && (
          <div className="flex items-center gap-3 px-3 py-2 mb-1">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-sm font-bold">
              {user.name.charAt(0)}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium truncate">{user.name}</p>
              <p className="text-xs text-gray-400 truncate">{user.email}</p>
            </div>
          </div>
        )}
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-300 hover:bg-gray-800 hover:text-white transition-colors w-full"
        >
          <LogOut className="w-4 h-4" />
          Déconnexion
        </button>
      </div>

    </aside>
  );
}