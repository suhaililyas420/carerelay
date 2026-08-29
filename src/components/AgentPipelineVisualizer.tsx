import React from 'react';
import { AgentStep, Language } from '../types';
import { translations } from '../constants/translations';
import { 
  FileSearch, 
  Mic, 
  Sparkles, 
  ShieldCheck, 
  Languages, 
  QrCode, 
  CheckCircle2, 
  Loader2 
} from 'lucide-react';

interface Props {
  steps: AgentStep[];
  currentStepIndex: number;
  lang: Language;
}

export const AgentPipelineVisualizer: React.FC<Props> = ({ steps, currentStepIndex, lang }) => {
  const t = translations[lang];

  const getIcon = (id: string) => {
    switch (id) {
      case 'DocumentAgent': return <FileSearch className="w-5 h-5" />;
      case 'VoiceAgent': return <Mic className="w-5 h-5" />;
      case 'ExtractionAgent': return <Sparkles className="w-5 h-5" />;
      case 'VerificationAgent': return <ShieldCheck className="w-5 h-5" />;
      case 'TranslationAgent': return <Languages className="w-5 h-5" />;
      case 'AccessAgent': return <QrCode className="w-5 h-5" />;
      default: return <Sparkles className="w-5 h-5" />;
    }
  };

  return (
    <div className="bg-slate-900 text-white p-5 sm:p-6 rounded-3xl border border-slate-800 shadow-xl space-y-4 my-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div>
          <h3 className="font-extrabold text-sm sm:text-base flex items-center gap-2">
            <span className="text-sky-400">Controlled Multi-Agent AI Pipeline</span>
            <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
              Evidence-first
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Each step preserves source evidence and surfaces uncertainty before handoff
          </p>
        </div>

        <div className="text-xs font-mono text-slate-400 flex items-center gap-2">
          <span>Step {Math.min(currentStepIndex + 1, steps.length)} of {steps.length}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {steps.map((step, idx) => {
          const isCurrent = idx === currentStepIndex;
          const isDone = step.state === 'completed' || idx < currentStepIndex;
          const isPending = !isCurrent && !isDone;

          const cardClass = isCurrent
            ? 'border-sky-500 bg-sky-950/30 ring-1 ring-sky-500'
            : isDone
            ? 'border-emerald-500/40 bg-emerald-950/10'
            : 'border-slate-800 bg-slate-900/40 opacity-60';

          return (
            <div
              key={step.id}
              className={`p-3.5 rounded-2xl border transition-all duration-300 flex flex-col justify-between ${cardClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <div className={`p-1.5 rounded-lg ${
                      isCurrent 
                        ? 'bg-sky-500 text-white animate-pulse' 
                        : isDone 
                        ? 'bg-emerald-500/20 text-emerald-400' 
                        : 'bg-slate-800 text-slate-400'
                    }`}>
                      {getIcon(step.id)}
                    </div>
                    <span className={isCurrent ? 'text-sky-300 font-extrabold' : isDone ? 'text-emerald-300' : 'text-slate-300'}>
                      {step.name}
                    </span>
                  </div>

                  {isCurrent && (
                    <Loader2 className="w-4 h-4 text-sky-400 animate-spin" />
                  )}
                  {isDone && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  )}
                </div>

                <p className="text-[11px] text-slate-400 leading-snug font-medium line-clamp-2">
                  {step.roleDescription}
                </p>
              </div>

              <div className="mt-2.5 pt-2 border-t border-white/5 text-[10px] font-mono flex items-center justify-between text-slate-400">
                <span className={isCurrent ? 'text-sky-300 animate-pulse' : ''}>
                  {step.message}
                </span>
                {step.durationMs && (
                  <span className="opacity-75">{step.durationMs}ms</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
