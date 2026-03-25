"use client";

import { useState } from "react";
import { AppLayout, PageHeader } from "@/components/layout/app-layout";
import { Save, Clock } from "lucide-react";

type SLAConfig = {
  priority: string;
  label: string;
  color: string;
  hours: number;
};

const initialSLA: SLAConfig[] = [
  { priority: "critical", label: "Critique", color: "bg-red-100 text-red-700 border-red-200",      hours: 4  },
  { priority: "high",     label: "Haute",    color: "bg-orange-100 text-orange-700 border-orange-200", hours: 8  },
  { priority: "medium",   label: "Moyenne",  color: "bg-yellow-100 text-yellow-700 border-yellow-200", hours: 24 },
  { priority: "low",      label: "Basse",    color: "bg-gray-100 text-gray-700 border-gray-200",    hours: 72 },
];

export default function SLASettingsPage() {
  const [slaConfig, setSlaConfig] = useState<SLAConfig[]>(initialSLA);
  const [saved, setSaved] = useState(false);

  const handleChange = (priority: string, value: string) => {
    setSlaConfig(slaConfig.map((s) =>
      s.priority === priority ? { ...s, hours: Number(value) } : s
    ));
    setSaved(false);
  };

  const handleSave = async () => {
    await new Promise((r) => setTimeout(r, 600));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <AppLayout>
      <PageHeader
        title="Paramétrage SLA"
        subtitle="Définissez les délais de résolution par priorité"
      />

      {saved && (
        <div className="flex items-center gap-2 p-3.5 bg-green-50 border border-green-200 rounded-xl mb-5 text-sm text-green-700">
          ✓ Configuration SLA enregistrée avec succès
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <div className="grid grid-cols-3 text-sm font-medium text-gray-500">
            <span>Priorité</span>
            <span>Délai maximum (heures)</span>
            <span>Équivalent</span>
          </div>
        </div>

        <div className="divide-y divide-gray-100">
          {slaConfig.map((sla) => (
            <div key={sla.priority} className="px-6 py-5 grid grid-cols-3 items-center gap-4">
              <span className={`px-3 py-1 rounded-full text-sm font-medium border w-fit ${sla.color}`}>
                {sla.label}
              </span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <input
                  type="number"
                  min={1}
                  max={720}
                  value={sla.hours}
                  onChange={(e) => handleChange(sla.priority, e.target.value)}
                  className="w-24 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 text-center"
                />
                <span className="text-sm text-gray-400">heures</span>
              </div>
              <span className="text-sm text-gray-500">
                {sla.hours < 24 ? `${sla.hours}h` : sla.hours === 24 ? "1 jour" : `${Math.round(sla.hours / 24)} jours`}
              </span>
            </div>
          ))}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50 flex justify-end">
          <button
            onClick={handleSave}
            className="flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Save className="w-4 h-4" />
            Enregistrer
          </button>
        </div>
      </div>

      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl text-sm text-blue-700">
        <strong>Info :</strong> Le délai SLA est calculé à partir de la date de création du ticket.
        Un badge "SLA Dépassé" s'affiche automatiquement si le délai est dépassé.
      </div>
    </AppLayout>
  );
}