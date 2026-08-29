import React, { useState, useEffect } from 'react';
import { 
  EmergencyCardPayload, 
  Language, 
  ExtractedMedication 
} from '../types';
import { translations } from '../constants/translations';
import { TranslationAgent } from '../agents/translationAgent';
import { AccessAgent } from '../agents/accessAgent';
import { QRCodeSVG } from 'qrcode.react';
import { 
  ShieldAlert, 
  QrCode, 
  Clock, 
  Phone, 
  Share2, 
  Copy, 
  Check, 
  Printer, 
  ExternalLink, 
  AlertOctagon, 
  AlertTriangle, 
  HeartHandshake, 
  CheckCircle2,
  Stethoscope,
  Activity,
  Headphones,
  Smartphone,
  CreditCard
} from 'lucide-react';

interface Props {
  card: EmergencyCardPayload;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  onOpenClinicianView: () => void;
  onUpdateDuration: (mins: number) => void;
  highContrast: boolean;
  onOpenAudioBriefing: () => void;
  onOpenQRScanner: () => void;
  onOpenWalletCard: () => void;
}

export const EmergencyCard: React.FC<Props> = ({
  card,
  lang,
  onLanguageChange,
  onOpenClinicianView,
  onUpdateDuration,
  highContrast,
  onOpenAudioBriefing,
  onOpenQRScanner,
  onOpenWalletCard
}) => {
  const t = translations[lang];

  const [remainingSeconds, setRemainingSeconds] = useState(AccessAgent.getRemainingSeconds(card.expiresAt));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      const rem = AccessAgent.getRemainingSeconds(card.expiresAt);
      setRemainingSeconds(rem);
    }, 1000);
    return () => clearInterval(timer);
  }, [card.expiresAt]);

  const formatCountdown = (totalSecs: number) => {
    if (totalSecs <= 0) return "EXPIRED";
    const mins = Math.floor(totalSecs / 60);
    const secs = totalSecs % 60;
    return `${mins}m ${secs < 10 ? '0' : ''}${secs}s`;
  };

  const clinicianUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/#clinician/${card.token}`
    : `https://carerelay.app/#clinician/${card.token}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(clinicianUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleWhatsAppShare = () => {
    const text = encodeURIComponent(
      `🚨 CareRelay Emergency Health Card for ${card.patient.name} (68M)\n\n` +
      `Verified Medicines & Allergy Warnings: ${clinicianUrl}\n\n` +
      `Expires in ${Math.ceil(remainingSeconds / 60)} minutes. Strictly patient-controlled.`
    );
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const handlePrint = () => {
    window.print();
  };

  const cardThemeClass = highContrast
    ? 'bg-slate-950 text-white border-amber-500 shadow-2xl ring-2 ring-amber-500'
    : 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white border-slate-200 dark:border-slate-800 shadow-xl';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in space-y-6">
      
      {/* Top Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800 p-4 rounded-3xl border border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-600 dark:text-sky-400" />
          <span className="text-xs font-bold">{t.emergencyCard.expiryOptions}</span>
          <div className="flex items-center gap-1">
            {[15, 60, 1440].map((mins) => (
              <button
                key={mins}
                onClick={() => onUpdateDuration(mins)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all ${
                  card.durationMinutes === mins
                    ? 'bg-sky-600 text-white'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                }`}
              >
                {mins === 15 ? '15m' : mins === 60 ? '1h' : '24h'}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={onOpenAudioBriefing}
            className="px-3.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-xs transition-all animate-pulse-subtle"
            title="Listen to paramedic hands-free readout"
          >
            <Headphones className="w-3.5 h-3.5" />
            <span>Audio Readout (EN/HI/KN)</span>
          </button>

          <button
            onClick={onOpenWalletCard}
            className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50 transition-all shadow-xs"
          >
            <CreditCard className="w-3.5 h-3.5 text-sky-600" />
            <span>Wallet ID Badge</span>
          </button>

          <button
            onClick={onOpenQRScanner}
            className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50 transition-all shadow-xs"
          >
            <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Simulate Scan</span>
          </button>

          <button
            onClick={handleCopyLink}
            className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1.5 hover:bg-slate-50 transition-all shadow-xs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? t.emergencyCard.linkCopied : t.emergencyCard.copyLink}</span>
          </button>

          <button
            onClick={onOpenClinicianView}
            className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md shadow-sky-600/30 transition-all"
          >
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{t.emergencyCard.openClinicianPortal}</span>
          </button>
        </div>
      </div>

      {/* Main High-Contrast Emergency Card */}
      <div className={`p-6 sm:p-8 rounded-3xl border transition-all ${cardThemeClass}`}>
        
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase bg-red-600 text-white shadow-sm animate-pulse-subtle">
                🚨 {t.emergencyCard.badge}
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                {t.emergencyCard.sourceGroundingBadge}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight mt-2">
              {card.patient.name}
            </h2>
            <p className="text-xs sm:text-sm font-semibold opacity-80">
              {card.patient.age} Y / {card.patient.gender} • Blood Group: <strong className="font-black text-red-500 text-sm">{card.patient.bloodGroup}</strong>
            </p>
          </div>

          {/* QR Code & Token Expiry Badge */}
          <div
            onClick={onOpenQRScanner}
            className="flex flex-col items-center bg-white p-3 rounded-2xl border border-slate-300 shadow-md cursor-pointer hover:scale-105 transition-transform"
            title="Click to simulate doctor camera scan"
          >
            <QRCodeSVG
              value={clinicianUrl}
              size={110}
              level="H"
              includeMargin={false}
            />
            <span className="text-[10px] font-mono font-bold text-slate-800 mt-1.5">
              TOKEN: {card.token}
            </span>
            <span className="text-[10px] font-mono font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded-md mt-0.5">
              ⏱️ {formatCountdown(remainingSeconds)}
            </span>
          </div>
        </div>

        {/* Critical Allergy Alert Banner */}
        <div className="mt-5 p-4 rounded-2xl bg-red-600 text-white shadow-lg space-y-1">
          <div className="flex items-center gap-2">
            <AlertOctagon className="w-5 h-5" />
            <h3 className="font-black text-sm tracking-wide uppercase">
              {t.emergencyCard.allergiesAlertTitle}
            </h3>
          </div>
          <p className="text-xs sm:text-sm font-bold opacity-95">
            {card.allergies[0]?.allergen || "Oral NSAIDs & Unspecified Painkillers"}
          </p>
          <p className="text-[11px] opacity-80 font-medium">
            {t.emergencyCard.allergiesSub} • Source: Dr. Priya Nair Rx + Caregiver Voice Note
          </p>
        </div>

        {/* Prescription Conflict Warning */}
        {card.conflicts.length > 0 && (
          <div className="mt-3 p-3.5 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-950 dark:text-amber-100 text-xs font-semibold flex items-center gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>
              <strong>Active Conflict:</strong> Prescription 1 (5mg) vs Prescription 2 (10mg) for Amlodipine. Clinician must verify before redosing.
            </span>
          </div>
        )}

        {/* Verified Medicines Section */}
        <div className="mt-6 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            <span>{t.emergencyCard.verifiedMedicinesTitle}</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {card.medications.map((med) => (
              <div
                key={med.id}
                className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {med.medicine}
                    </h4>
                    <span className="font-mono text-xs font-bold px-2 py-0.5 rounded-md bg-sky-500/10 text-sky-700 dark:text-sky-300">
                      {med.strength}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 font-medium">
                    {TranslationAgent.translateMedicationSchedule(med.schedule, lang)}
                  </p>
                </div>

                <div className="mt-2.5 pt-2 border-t border-black/5 dark:border-white/10 flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400">
                  <span>{med.source}</span>
                  {med.confirmedBy && (
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Confirmed
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Existing Conditions & Emergency Contact */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
              {t.emergencyCard.existingConditionsTitle}
            </h4>
            <div className="space-y-1">
              {card.patient.existingConditions.map((cond, i) => (
                <div key={i} className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                  <span>{cond}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">
              Emergency Contact
            </h4>
            <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-emerald-950 dark:text-emerald-200">
                  {card.patient.emergencyContact.name} ({card.patient.emergencyContact.relation})
                </p>
                <p className="text-xs font-mono font-bold text-emerald-700 dark:text-emerald-400">
                  {card.patient.emergencyContact.phone}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={`tel:${card.patient.emergencyContact.phone}`}
                  className="p-2 rounded-xl bg-emerald-600 text-white hover:bg-emerald-500 shadow-xs"
                  title="Call Emergency Contact"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  onClick={handleWhatsAppShare}
                  className="p-2 rounded-xl bg-green-600 text-white hover:bg-green-500 shadow-xs"
                  title="Share Card on WhatsApp"
                >
                  <Share2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory & Safety Notice */}
        <div className="mt-6 pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
          <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
            ⚠️ <strong>Notice for Clinicians:</strong> {t.clinicalVerificationNotice}
          </p>
        </div>

      </div>

    </div>
  );
};
