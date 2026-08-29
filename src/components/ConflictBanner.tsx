import React from 'react';
import { ConflictAlert, Language } from '../types';
import { translations } from '../constants/translations';
import { AlertTriangle, AlertOctagon, HelpCircle, ShieldAlert, CheckCircle2 } from 'lucide-react';

interface Props {
  conflicts: ConflictAlert[];
  lang: Language;
  onViewSource?: (docId: string) => void;
  onResolve?: (conflictId: string) => void;
}

export const ConflictBanner: React.FC<Props> = ({ conflicts, lang, onViewSource, onResolve }) => {
  const t = translations[lang];

  if (!conflicts || conflicts.length === 0) return null;

  return (
    <div className="space-y-3 my-4">
      {conflicts.map((conflict) => {
        const isDosage = conflict.type === 'dosage_conflict';
        const isAllergy = conflict.type === 'allergy_risk';
        const isIntake = conflict.type === 'intake_uncertainty';

        const bgClass = isDosage
          ? 'bg-amber-500/10 border-amber-500/40 text-amber-950 dark:text-amber-100'
          : isAllergy
          ? 'bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100'
          : 'bg-sky-500/10 border-sky-500/40 text-sky-950 dark:text-sky-100';

        const iconColor = isDosage
          ? 'text-amber-600 dark:text-amber-400'
          : isAllergy
          ? 'text-red-600 dark:text-red-400'
          : 'text-sky-600 dark:text-sky-400';

        return (
          <div
            key={conflict.id}
            className={`p-4 rounded-2xl border ${bgClass} shadow-sm transition-all`}
          >
            <div className="flex items-start gap-3.5">
              <div className={`p-2 rounded-xl bg-white/80 dark:bg-slate-900/80 shadow-sm shrink-0 ${iconColor}`}>
                {isDosage && <AlertTriangle className="w-6 h-6" />}
                {isAllergy && <AlertOctagon className="w-6 h-6" />}
                {isIntake && <HelpCircle className="w-6 h-6" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
                    <span>{conflict.title}</span>
                    <span className="px-2 py-0.5 text-[11px] font-bold rounded-full uppercase tracking-wide bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/30">
                      {conflict.severity} Priority
                    </span>
                  </h4>
                </div>

                <p className="text-xs sm:text-sm mt-1.5 opacity-90 leading-relaxed font-medium">
                  {conflict.description}
                </p>

                <div className="mt-3 pt-2.5 border-t border-black/5 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                  <div className="text-xs font-semibold flex items-center gap-1.5 opacity-80">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    <span>Recommended Action: {conflict.recommendedAction}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {conflict.sourceDocs.map((doc, idx) => (
                      <button
                        key={idx}
                        onClick={() => onViewSource && onViewSource('doc_rx_02')}
                        className="px-2.5 py-1 text-[11px] font-bold rounded-lg bg-white/90 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-600 hover:bg-slate-100 shadow-xs"
                      >
                        📄 Source: {doc.split('(')[0].trim()}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
