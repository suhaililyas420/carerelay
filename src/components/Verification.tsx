import React, { useState } from 'react';
import { 
  ExtractedMedication, 
  ConflictAlert, 
  AllergyEntry, 
  UploadedDocument, 
  Language,
  ConfirmationAudit
} from '../types';
import { translations } from '../constants/translations';
import { TranslationAgent } from '../agents/translationAgent';
import { ConflictBanner } from './ConflictBanner';
import { DocumentViewerModal } from './DocumentViewerModal';
import { EditMedicationModal } from './EditMedicationModal';
import { 
  CheckSquare, 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  Edit3, 
  Eye, 
  Flag, 
  ArrowRight, 
  Sparkles, 
  UserCheck, 
  FileText,
  AlertOctagon,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  medications: ExtractedMedication[];
  conflicts: ConflictAlert[];
  allergies: AllergyEntry[];
  documents: UploadedDocument[];
  lang: Language;
  onUpdateMedication: (updated: ExtractedMedication) => void;
  onGenerateCard: () => void;
}

export const Verification: React.FC<Props> = ({
  medications,
  conflicts,
  allergies,
  documents,
  lang,
  onUpdateMedication,
  onGenerateCard
}) => {
  const t = translations[lang];

  const [selectedDocForModal, setSelectedDocForModal] = useState<UploadedDocument | null>(null);
  const [highlightSnippet, setHighlightSnippet] = useState<string>('');
  const [editingMed, setEditingMed] = useState<ExtractedMedication | null>(null);

  const handleConfirm = (med: ExtractedMedication) => {
    const updated: ExtractedMedication = {
      ...med,
      status: 'confirmed',
      requiresProfessionalVerification: false,
      confirmedBy: {
        name: 'Rohan Sharma (Son)',
        role: 'caregiver',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: 'confirmed'
      }
    };
    onUpdateMedication(updated);
  };

  const handleFlagClinician = (med: ExtractedMedication) => {
    const updated: ExtractedMedication = {
      ...med,
      status: 'uncertain',
      requiresProfessionalVerification: true,
      confirmedBy: {
        name: 'Rohan Sharma (Son)',
        role: 'caregiver',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        action: 'flagged_for_clinician',
        notes: 'Caregiver requested doctor verification'
      }
    };
    onUpdateMedication(updated);
  };

  const handleInspectDoc = (docId: string, snippet?: string) => {
    const doc = documents.find(d => d.id === docId) || documents[0];
    setSelectedDocForModal(doc);
    setHighlightSnippet(snippet || '');
  };

  const handleGenerate = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.85 }
      });
    } catch (e) {}
    onGenerateCard();
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in space-y-6">
      
      {/* Title & Strongest Demo Line */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <CheckSquare className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {t.verification.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {t.verification.subtitle}
              </p>
            </div>
          </div>
        </div>

        <button
          onClick={handleGenerate}
          className="px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-[1.01] active:scale-[0.99]"
        >
          <Sparkles className="w-4 h-4" />
          <span>{t.verification.generateEmergencyCard}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Prominent Conflict & Uncertainty Warning Banners */}
      <ConflictBanner
        conflicts={conflicts}
        lang={lang}
        onViewSource={(docId) => handleInspectDoc(docId)}
      />

      {/* Structured Medication Grounding Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-sky-500" />
            <span>{t.verification.medicineCardTitle}</span>
          </h3>
          <span className="text-xs font-mono text-slate-400">
            {medications.length} items grounded
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {medications.map((med) => {
            const isConfirmed = med.status === 'confirmed';
            const isConflict = med.status === 'conflict_flagged';
            const isUncertain = med.status === 'uncertain';

            const borderClass = isConflict
              ? 'border-amber-400 dark:border-amber-600 bg-amber-50/20 dark:bg-amber-950/10'
              : isConfirmed
              ? 'border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900'
              : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';

            return (
              <div
                key={med.id}
                className={`p-5 rounded-3xl border ${borderClass} shadow-sm transition-all flex flex-col md:flex-row md:items-center justify-between gap-4`}
              >
                {/* Left: Medicine Info & Grounded Source */}
                <div className="space-y-2 flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-white">
                      {med.medicine}
                    </h4>
                    
                    <span className="px-2.5 py-0.5 rounded-lg bg-sky-100 dark:bg-sky-950 text-sky-800 dark:text-sky-300 font-mono font-bold text-xs">
                      {med.strength}
                    </span>

                    {/* Confidence Score Pill */}
                    <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      Confidence: {Math.round(med.confidence * 100)}%
                    </span>

                    {/* Status Pill */}
                    {isConflict && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500/20 text-amber-800 dark:text-amber-200 border border-amber-500/30 flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3 text-amber-600" />
                        <span>Dosage Conflict</span>
                      </span>
                    )}

                    {isConfirmed && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>{t.verification.confirmed}</span>
                      </span>
                    )}

                    {isUncertain && (
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-sky-500/20 text-sky-800 dark:text-sky-300 border border-sky-500/30 flex items-center gap-1">
                        <Flag className="w-3 h-3 text-sky-600" />
                        <span>Needs Clinician Review</span>
                      </span>
                    )}
                  </div>

                  {med.genericName && (
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {med.genericName}
                    </p>
                  )}

                  <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300">
                    <strong>{t.verification.schedule}:</strong> {TranslationAgent.translateMedicationSchedule(med.schedule, lang)}
                  </p>

                  {/* Grounded Source Tag */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      onClick={() => handleInspectDoc(med.sourceDocId, med.sourceSnippet)}
                      className="px-2.5 py-1 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-mono font-semibold flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 transition-colors"
                      title="Inspect original prescription snippet"
                    >
                      <Eye className="w-3.5 h-3.5 text-sky-500" />
                      <span>{med.source}</span>
                    </button>

                    {med.confirmedBy && (
                      <span className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-0.5 rounded-lg">
                        <UserCheck className="w-3.5 h-3.5" />
                        <span>Confirmed by {med.confirmedBy.name} ({med.confirmedBy.timestamp})</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Right: Actions */}
                <div className="flex flex-wrap md:flex-col items-center justify-end gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100 dark:border-slate-800">
                  <button
                    onClick={() => handleConfirm(med)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-xs ${
                      isConfirmed
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 border border-emerald-300'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{isConfirmed ? t.verification.confirmed : t.verification.confirmFact}</span>
                  </button>

                  <button
                    onClick={() => setEditingMed(med)}
                    className="px-3.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold flex items-center gap-1.5 border border-slate-200 dark:border-slate-700 transition-all"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>{t.verification.editFact}</span>
                  </button>

                  <button
                    onClick={() => handleFlagClinician(med)}
                    className="px-3.5 py-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100 text-sky-700 dark:text-sky-300 text-xs font-bold flex items-center gap-1.5 border border-sky-200 dark:border-sky-800 transition-all"
                  >
                    <Flag className="w-3.5 h-3.5" />
                    <span>{t.verification.flagForClinician}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Edit Medication Modal */}
      <EditMedicationModal
        medication={editingMed}
        lang={lang}
        onSave={(updated) => onUpdateMedication(updated)}
        onClose={() => setEditingMed(null)}
      />

      {/* Document Inspector Modal */}
      <DocumentViewerModal
        document={selectedDocForModal}
        highlightText={highlightSnippet}
        onClose={() => setSelectedDocForModal(null)}
      />

    </div>
  );
};
