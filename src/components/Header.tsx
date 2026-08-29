import React from 'react';
import { Language } from '../types';
import { translations } from '../constants/translations';
import { LanguageSwitcher } from './LanguageSwitcher';
import { 
  HeartPulse, 
  Sparkles, 
  Moon, 
  Sun, 
  RotateCcw, 
  ShieldCheck, 
  User, 
  Upload, 
  CheckSquare, 
  QrCode, 
  Stethoscope,
  Award,
  ShieldAlert,
  Smartphone,
  ChevronRight,
  Headphones,
  CheckCircle2
} from 'lucide-react';

interface Props {
  currentScreen: number;
  onNavigate: (screen: number) => void;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  highContrast: boolean;
  onToggleHighContrast: () => void;
  onLoadDemoScenario: () => void;
  onReset: () => void;
  onOpenImpactModal: () => void;
  onOpenSafetyMatrix: () => void;
  onOpenQRScanner: () => void;
  onOpenAudioBriefing: () => void;
}

export const Header: React.FC<Props> = ({
  currentScreen,
  onNavigate,
  lang,
  onLanguageChange,
  highContrast,
  onToggleHighContrast,
  onLoadDemoScenario,
  onReset,
  onOpenImpactModal,
  onOpenSafetyMatrix,
  onOpenQRScanner,
  onOpenAudioBriefing
}) => {
  const t = translations[lang];

  const screens = [
    { id: 1, label: t.nav.patientSetup, short: "Setup", icon: <User className="w-4 h-4" /> },
    { id: 2, label: t.nav.documentUpload, short: "Upload", icon: <Upload className="w-4 h-4" /> },
    { id: 3, label: t.nav.verification, short: "Verify", icon: <CheckSquare className="w-4 h-4" /> },
    { id: 4, label: t.nav.emergencyCard, short: "Card & QR", icon: <QrCode className="w-4 h-4" /> },
    { id: 5, label: t.nav.clinicianView, short: "Doctor View", icon: <Stethoscope className="w-4 h-4" /> }
  ];

  return (
    <header className="sticky top-0 z-40 glass-header border-b border-slate-200/80 dark:border-slate-800/80 shadow-xs transition-colors">
      
      {/* Top Value Proposition & Quick Tools Banner */}
      <div className="bg-gradient-to-r from-sky-900 via-indigo-900 to-slate-900 text-white text-[11px] sm:text-xs py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
          
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500/20 text-emerald-300 px-2.5 py-0.5 rounded-full text-[10px] uppercase font-bold tracking-wider border border-emerald-500/40 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Source-linked • Patient-controlled
            </span>
            <span className="hidden lg:inline font-semibold text-slate-200">
              "{t.strongestDemoLine}"
            </span>
            <span className="lg:hidden font-semibold text-slate-200">
              Source-linked • Patient-controlled
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={onOpenAudioBriefing}
              className="bg-red-500/30 hover:bg-red-500/50 text-red-200 hover:text-white font-bold text-[11px] px-2.5 py-1 rounded-xl border border-red-500/40 flex items-center gap-1 transition-all"
              title="Paramedic Audio Readout"
            >
              <Headphones className="w-3 h-3 text-red-400" />
              <span className="hidden sm:inline">Audio Readout</span>
            </button>

            <button
              onClick={onOpenSafetyMatrix}
              className="bg-amber-500/20 hover:bg-amber-500/40 text-amber-200 hover:text-white font-bold text-[11px] px-2.5 py-1 rounded-xl border border-amber-500/40 flex items-center gap-1 transition-all"
              title="Medication safety flags — informational only"
            >
              <ShieldAlert className="w-3 h-3 text-amber-400" />
              <span className="hidden sm:inline">Safety Matrix</span>
            </button>

            <button
              onClick={onOpenImpactModal}
              className="bg-purple-500/20 hover:bg-purple-500/40 text-purple-200 hover:text-white font-bold text-[11px] px-2.5 py-1 rounded-xl border border-purple-500/40 flex items-center gap-1 transition-all"
              title="Judge Pitch & Impact Metrics Dashboard"
            >
              <Award className="w-3 h-3 text-amber-300" />
              <span className="hidden sm:inline">Pitch & Metrics</span>
            </button>

            <button
              onClick={onLoadDemoScenario}
              className="bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 font-black text-[11px] px-3.5 py-1 rounded-xl flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all hover:scale-105 active:scale-95"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950" />
              <span>{t.nav.loadDemoScenario}</span>
            </button>

            <button
              onClick={onReset}
              title="Reset Demo Data"
              className="text-white/70 hover:text-white hover:bg-white/10 p-1 rounded-lg transition-all"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        
        {/* Brand Logo & Tagline */}
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate(1)}>
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-sky-600 via-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/25 group-hover:scale-105 transition-transform">
            <HeartPulse className="w-6 h-6 animate-pulse-subtle" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-black text-xl tracking-tight bg-gradient-to-r from-slate-900 via-sky-900 to-slate-800 dark:from-white dark:via-sky-200 dark:to-slate-200 bg-clip-text text-transparent">
                {t.appName}
              </h1>
              <span className="hidden md:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
                Verified Handoff
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400 font-semibold line-clamp-1">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onOpenQRScanner}
            className="px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-emerald-500/10 to-sky-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 text-xs font-bold flex items-center gap-1.5 hover:bg-emerald-500/20 transition-all shadow-xs"
            title="Simulate Doctor scanning the patient's QR code"
          >
            <Smartphone className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <span className="font-extrabold">Simulate QR Scan</span>
          </button>

          <LanguageSwitcher currentLang={lang} onLanguageChange={onLanguageChange} />
          
          <button
            onClick={onToggleHighContrast}
            className={`p-2 rounded-2xl border text-xs font-bold flex items-center gap-1.5 transition-all ${
              highContrast
                ? 'bg-amber-500 text-slate-950 border-amber-600 shadow-md glow-amber'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-200'
            }`}
            title="Toggle High Contrast / Dark Mode for Emergency Responders"
          >
            {highContrast ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            <span className="hidden xl:inline font-extrabold">{highContrast ? 'Normal Mode' : 'High Contrast'}</span>
          </button>
        </div>
      </div>

      {/* Modern Connected Step Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center justify-between min-w-[650px] bg-slate-100/80 dark:bg-slate-900/60 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-800/80">
          {screens.map((s, idx) => {
            const isActive = currentScreen === s.id;
            const isCompleted = currentScreen > s.id;

            return (
              <React.Fragment key={s.id}>
                <button
                  onClick={() => onNavigate(s.id)}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-2 ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30 glow-sky'
                      : isCompleted
                      ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-slate-800/60'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black ${
                    isActive
                      ? 'bg-white text-sky-600'
                      : isCompleted
                      ? 'bg-emerald-500 text-white'
                      : 'bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                  }`}>
                    {isCompleted ? <CheckCircle2 className="w-3.5 h-3.5" /> : s.id}
                  </span>
                  <span className="truncate">{s.label}</span>
                </button>

                {idx < screens.length - 1 && (
                  <div className="px-1 text-slate-400/60 shrink-0">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

    </header>
  );
};
