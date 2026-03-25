"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import { ArrowLeft, Send } from "lucide-react";

export default function NewTicketPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    category: "general",
  });

  const [errors, setErrors] = useState({
    title: "",
    description: "",
  });

  // ── Validation ──
  const validate = () => {
    const newErrors = { title: "", description: "" };
    let isValid = true;

    if (!form.title.trim()) {
      newErrors.title = "Le titre est obligatoire";
      isValid = false;
    }

    if (!form.description.trim()) {
      newErrors.description = "La description est obligatoire";
      isValid = false;
    } else if (form.description.length < 20) {
      newErrors.description = "Minimum 20 caractères";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  // ── Soumission ──
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    // TODO: remplacer par POST /api/tickets quand l'API est prête
    await new Promise((r) => setTimeout(r, 1000));
    setIsLoading(false);
    router.push("/client/tickets");
  };

  return (
    <AppLayout>
      <div className="max-w-2xl">
        <PageHeader
          title="Nouveau ticket"
          subtitle="Décrivez votre problème en détail"
        />

        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Titre */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Titre <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="Ex: Impossible de se connecter"
                className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  errors.title ? "border-red-300 bg-red-50" : "border-gray-300"
                }`}
              />
              {errors.title && (
                <p className="text-xs text-red-600 mt-1">{errors.title}</p>
              )}
            </div>

            {/* Priorité + Catégorie */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Priorité
                </label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="low">Basse</option>
                  <option value="medium">Moyenne</option>
                  <option value="high">Haute</option>
                  <option value="critical">Critique</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Catégorie
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="technical">Technique</option>
                  <option value="billing">Facturation</option>
                  <option value="general">Général</option>
                  <option value="other">Autre</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={5}
                placeholder="Décrivez votre problème en détail..."
                className={`w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none ${
                  errors.description ? "border-red-300 bg-red-50" : "border-gray-300"
                }`}
              />
              <div className="flex justify-between mt-1">
                {errors.description ? (
                  <p className="text-xs text-red-600">{errors.description}</p>
                ) : (
                  <span />
                )}
                <p className="text-xs text-gray-400">
                  {form.description.length} caractères
                </p>
              </div>
            </div>

            {/* Boutons */}
            <div className="flex gap-3 pt-2">
              <Link
                href="/client/tickets"
                className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Annuler
              </Link>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                <Send className="w-4 h-4" />
                {isLoading ? "Envoi..." : "Soumettre"}
              </button>
            </div>

          </form>
        </div>
      </div>
    </AppLayout>
  );
}