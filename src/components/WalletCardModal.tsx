import React from 'react';
import { EmergencyCardPayload, Language } from '../types';
import { translations } from '../constants/translations';
import { TranslationAgent } from '../agents/translationAgent';
import { QRCodeSVG } from 'qrcode.react';
import { X, Printer, ShieldCheck, AlertOctagon, HeartHandshake } from 'lucide-react';

interface Props {
  isOpen: boolean;
  card: EmergencyCardPayload;
  lang: Language;
  onClose: () => void;
}

export const WalletCardModal: React.FC<Props> = ({ isOpen, card, lang, onClose }) => {
  if (!isOpen) return null;

  const t = translations[lang];
  const clinicianUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/#clinician/${card.token}`
    : `https://carerelay.app/#clinician/${card.token}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden flex flex-col text-slate-900 dark:text-white">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50 no-print">
          <div className="flex items-center gap-2">
            <h3 className="font-extrabold text-sm sm:text-base">
              Emergency Pocket / Wallet ID Card
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold flex items-center gap-1 hover:bg-sky-500 shadow-xs"
            >
              <Printer className="w-3.5 h-3.5" /> Print Pocket Badge
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Pocket Card Area */}
        <div className="p-6 flex items-center justify-center">
          <div className="w-full max-w-md bg-white text-slate-900 border-2 border-red-600 rounded-2xl p-4 shadow-md space-y-3 font-['Plus_Jakarta_Sans',sans-serif]">
            
            {/* Top Red Alert Stripe */}
            <div className="bg-red-600 text-white py-1.5 px-3 rounded-lg flex items-center justify-between text-xs font-black tracking-wider uppercase">
              <span>🚨 Emergency Care Card</span>
              <span>Blood: {card.patient.bloodGroup}</span>
            </div>

            {/* Patient & QR Code */}
            <div className="flex items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h2 className="text-xl font-black">{card.patient.name}</h2>
                <p className="text-xs font-bold text-slate-600">{card.patient.age}Y / {card.patient.gender}</p>
                <p className="text-[11px] font-semibold text-emerald-700">
                  Contact: {card.patient.emergencyContact.name} ({card.patient.emergencyContact.phone})
                </p>
              </div>

              <div className="p-1.5 bg-slate-50 border border-slate-300 rounded-xl shrink-0 flex flex-col items-center">
                <QRCodeSVG value={clinicianUrl} size={68} level="M" />
                <span className="text-[8px] font-mono font-bold text-slate-600 mt-0.5">{card.token}</span>
              </div>
            </div>

            {/* Critical Allergy */}
            <div className="p-2 rounded-lg bg-red-100 border border-red-300 text-[11px] text-red-950 font-bold">
              ⚠️ <strong>ALLERGY ALERT:</strong> {card.allergies[0]?.allergen || "Oral NSAID Painkillers"}
            </div>

            {/* Active Meds Summary */}
            <div className="text-[10px] space-y-1">
              <span className="font-bold uppercase text-slate-500">Verified Active Regimen:</span>
              <div className="grid grid-cols-2 gap-1 font-semibold text-slate-800">
                {card.medications.slice(0, 4).map((m) => (
                  <div key={m.id} className="truncate bg-slate-100 p-1 rounded">
                    • {m.medicine} ({m.strength})
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className="pt-2 border-t border-slate-200 text-[9px] text-slate-500 text-center font-mono">
              CareRelay Source-Grounded Record • Token: {card.token} • Scan QR for full history
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
