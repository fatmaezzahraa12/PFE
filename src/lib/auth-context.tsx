"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import type { User, UserRole } from "@/types";
import { MOCK_USERS } from "@/lib/mock-data";

// ── Type du contexte ──
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  switchRole: (role: UserRole) => void;
}

// ── Création du contexte ──
const AuthContext = createContext<AuthContextType | null>(null);

// ── Provider : enveloppe toute l'app ──
export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Charger l'utilisateur sauvegardé au démarrage
  useEffect(() => {
    const saved = localStorage.getItem("session");
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {}
    }
    setIsLoading(false);
  }, []);

  // Connexion
  // TODO : remplacer par fetch("/api/auth/login") quand l'API est prête
  const login = async (email: string, _password: string) => {
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simule délai réseau

    const found = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase()
    );

    if (found) {
      setUser(found);
      localStorage.setItem("session", JSON.stringify(found));
      setIsLoading(false);
      return { success: true };
    }

    setIsLoading(false);
    return { success: false, error: "Email ou mot de passe incorrect." };
  };

  // Déconnexion
const logout = () => {
  setUser(null);
  localStorage.removeItem("session");
  window.location.href = "/login";
};

  // Changer de rôle rapidement (pour la démo)
  const switchRole = (role: UserRole) => {
    const found = MOCK_USERS.find((u) => u.role === role);
    if (found) {
      setUser(found);
      localStorage.setItem("session", JSON.stringify(found));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── Hook pour utiliser le contexte ──
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth doit être dans un AuthProvider");
  return ctx;
}