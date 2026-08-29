import React from 'react';
import { X, TrendingUp, ShieldCheck, Zap, Award, Sparkles, Building2, CheckCircle2 } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ImpactMetricsModal: React.FC<Props> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full max-h-[85vh] shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">
                Judge Pitch & Clinical Impact Dashboard
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Why CareRelay is unique, safe, and viable for healthcare scaling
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

        {/* Body */}
        <div className="p-6 space-y-5 overflow-y-auto flex-1 text-xs">
          
          {/* Top 4 Numbers */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-center">
              <span className="text-xl font-black text-sky-600 dark:text-sky-400">45s</span>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">ER Handoff Time</p>
              <span className="text-[10px] text-emerald-600 font-bold">demo target: under 60 sec</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center">
              <span className="text-xl font-black text-emerald-600 dark:text-emerald-400">100%</span>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">Source Coverage</p>
              <span className="text-[10px] text-emerald-600 font-bold">Evidence linked</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-center">
              <span className="text-xl font-black text-amber-600 dark:text-amber-400">Demo: 0</span>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">Ungrounded Facts</p>
              <span className="text-[10px] text-amber-700 font-bold">Uncertainty surfaced</span>
            </div>

            <div className="p-3.5 rounded-2xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-center">
              <span className="text-xl font-black text-purple-600 dark:text-purple-400">3 Langs</span>
              <p className="text-[10px] font-bold text-slate-500 uppercase mt-0.5">Multilingual</p>
              <span className="text-[10px] text-purple-700 font-bold">EN / HI / KN</span>
            </div>
          </div>

          {/* Novelty vs Chatbots */}
          <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-2">
            <h4 className="font-extrabold text-sm text-slate-900 dark:text-white flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-500" />
              <span>Why CareRelay is Novel (The Anti-Chatbot Approach)</span>
            </h4>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Most health AI projects build conversational chatbots that risk making up dosages or diagnostic claims. CareRelay strictly adheres to WHO AI guidance: <strong>it does not diagnose, does not change dosages, and links every fact to its original document line.</strong>
            </p>
          </div>

          {/* Revenue & Scaling Model */}
          <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 space-y-2">
            <h4 className="font-extrabold text-sm text-emerald-900 dark:text-emerald-200 flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-600" />
              <span>Monetization & Go-To-Market</span>
            </h4>
            <ul className="space-y-1.5 text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>B2B Clinic Subscriptions (₹2,500/mo)</strong>: Clinics issue CareRelay QR cards for chronic patients.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Hospital Discharge Workflows (₹15,000/mo)</strong>: Automated conversion of discharge summaries into caregiver emergency cards.</span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Pharmacy & Senior Living Distribution</strong>: Free personal version with upsell on extended cloud storage.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs hover:opacity-90 transition-all"
          >
            Close Dashboard
          </button>
        </div>

      </div>
    </div>
  );
};
