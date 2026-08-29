import React from 'react';
import { Language } from '../types';
import { Globe } from 'lucide-react';

interface Props {
  currentLang: Language;
  onLanguageChange: (lang: Language) => void;
  variant?: 'light' | 'dark' | 'compact';
}

export const LanguageSwitcher: React.FC<Props> = ({ currentLang, onLanguageChange, variant = 'light' }) => {
  const options: { id: Language; label: string; sub: string }[] = [
    { id: 'en', label: 'English', sub: 'EN' },
    { id: 'hi', label: 'हिंदी', sub: 'Hindi' },
    { id: 'kn', label: 'ಕನ್ನಡ', sub: 'Kannada' }
  ];

  return (
    <div className="inline-flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
      <div className="flex items-center gap-1 px-2 text-slate-500 dark:text-slate-400 text-xs font-semibold">
        <Globe className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Lang:</span>
      </div>
      <div className="flex items-center gap-1">
        {options.map((opt) => {
          const isActive = currentLang === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onLanguageChange(opt.id)}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-sky-600 text-white shadow-sm ring-1 ring-sky-500'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
              title={`Switch language to ${opt.label}`}
            >
              <span>{opt.label}</span>
              <span className={`text-[10px] uppercase opacity-75 ${isActive ? 'text-sky-100' : 'text-slate-500'}`}>
                {opt.sub}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
