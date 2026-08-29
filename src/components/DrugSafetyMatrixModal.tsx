import React from 'react';
import { X, ShieldAlert, AlertOctagon, AlertTriangle, HelpCircle, CheckCircle2, FileText } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const DrugSafetyMatrixModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const safetyItems = [
    {
      category: "Critical Contraindication",
      drug: "Oral NSAIDs (Ibuprofen / Diclofenac / Aceclofenac / Naproxen)",
      status: "STRICTLY CONTRAINDICATED",
      severity: "critical",
      rationale: "Caregiver reports swelling/rash with painkillers; Dr. Priya Nair's prescription line 4 explicitly commands avoiding oral NSAIDs.",
      source: "Apex Orthopedics Rx (Line 4) & Caregiver Voice Note",
      action: "Do not administer in ER. Use Paracetamol 650mg if analgesic required."
    },
    {
      category: "Dosage Ambiguity",
      drug: "Tab. Amlodipine (5mg vs 10mg)",
      status: "CLINICAL CONFLICT",
      severity: "high",
      rationale: "Initial prescription (12-May) states 5mg OD; Follow-up prescription (20-Aug) steps up to 10mg OD. Risk of under-dosing or hypotension.",
      source: "Apollo Cardiology Rx 1 vs Rx 2",
      action: "Verify current physical strip at bedside before administering dose."
    },
    {
      category: "Administration Uncertainty",
      drug: "Morning Blood Pressure / Diabetes Regimen",
      status: "INTAKE UNVERIFIED",
      severity: "medium",
      rationale: "Caregiver voice note: 'Not sure which one he took this morning.' Potential risk of duplicate ingestion today.",
      source: "Caregiver Voice Audio (0:04)",
      action: "Check immediate baseline BP & Capillary Blood Glucose prior to redosing."
    },
    {
      category: "Cleared & Grounded",
      drug: "Tab. Paracetamol 650mg & Tab. Calcium + Vit D3",
      status: "VERIFIED SAFE",
      severity: "safe",
      rationale: "Prescribed SOS for acute osteoarthritis knee pain by Dr. Priya Nair with no adverse reactions reported.",
      source: "Apex Orthopedics Rx (Lines 1-2)",
      action: "Safe for administration SOS (Max 2g/day)."
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full max-h-[85vh] shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-500/10 text-red-600 dark:text-red-400">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">
                Clinical Drug Safety & Contraindication Matrix
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Automated multi-prescription conflict & interaction auditor
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4 overflow-y-auto flex-1">
          {safetyItems.map((item, i) => {
            const isCritical = item.severity === 'critical';
            const isHigh = item.severity === 'high';
            const isMedium = item.severity === 'medium';
            const isSafe = item.severity === 'safe';

            const bgClass = isCritical
              ? 'bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100'
              : isHigh
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-950 dark:text-amber-100'
              : isMedium
              ? 'bg-sky-500/10 border-sky-500/40 text-sky-950 dark:text-sky-100'
              : 'bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100';

            const badgeClass = isCritical
              ? 'bg-red-600 text-white'
              : isHigh
              ? 'bg-amber-500 text-slate-950'
              : isMedium
              ? 'bg-sky-600 text-white'
              : 'bg-emerald-600 text-white';

            return (
              <div key={i} className={`p-4 rounded-2xl border ${bgClass} space-y-2`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    {isCritical && <AlertOctagon className="w-4 h-4 text-red-600 dark:text-red-400" />}
                    {isHigh && <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />}
                    {isMedium && <HelpCircle className="w-4 h-4 text-sky-600 dark:text-sky-400" />}
                    {isSafe && <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />}
                    <h4 className="font-extrabold text-sm">{item.drug}</h4>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wide ${badgeClass}`}>
                    {item.status}
                  </span>
                </div>

                <p className="text-xs leading-relaxed font-medium opacity-90">
                  {item.rationale}
                </p>

                <div className="pt-2 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between text-[11px] gap-2 font-semibold">
                  <span className="opacity-80">📄 Source: {item.source}</span>
                  <span className="underline">Action: {item.action}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-all"
          >
            Done Reviewing
          </button>
        </div>

      </div>
    </div>
  );
};
