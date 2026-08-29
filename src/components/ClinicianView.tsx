import React, { useState } from 'react';
import { EmergencyCardPayload, Language, UploadedDocument } from '../types';
import { translations } from '../constants/translations';
import { TranslationAgent } from '../agents/translationAgent';
import { DocumentViewerModal } from './DocumentViewerModal';
import { 
  Stethoscope, 
  ShieldCheck, 
  AlertOctagon, 
  AlertTriangle, 
  FileText, 
  Eye, 
  CheckCircle2, 
  Clock, 
  Printer, 
  ArrowLeft, 
  Send, 
  HelpCircle,
  UserCheck,
  Building,
  Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  card: EmergencyCardPayload;
  lang: Language;
  onBackToPatient: () => void;
  onAddDoctorNote: (doctorName: string, note: string) => void;
}

export const ClinicianView: React.FC<Props> = ({
  card,
  lang,
  onBackToPatient,
  onAddDoctorNote
}) => {
  const t = translations[lang];

  const [selectedDocForModal, setSelectedDocForModal] = useState<UploadedDocument | null>(null);
  const [highlightSnippet, setHighlightSnippet] = useState<string>('');
  const [doctorName, setDoctorName] = useState('Dr. Sanjay Verma, MD (Emergency Medicine)');
  const [doctorNote, setDoctorNote] = useState('');
  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  const handleInspect = (docId: string, snippet?: string) => {
    const doc = card.documents.find(d => d.id === docId) || card.documents[0];
    setSelectedDocForModal(doc);
    setHighlightSnippet(snippet || '');
  };

  const handleSaveVerification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorNote.trim()) return;
    onAddDoctorNote(doctorName, doctorNote);
    setDoctorNote('');
    setVerifiedSuccess(true);
    try {
      confetti({ particleCount: 50, spread: 50 });
    } catch (e) {}
    setTimeout(() => setVerifiedSuccess(false), 3000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 animate-fade-in space-y-6">
      
      {/* Top Clinician Header */}
      <div className="bg-slate-900 text-white p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
            <Stethoscope className="w-7 h-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl sm:text-2xl font-black">
                {t.clinician.title}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {t.clinician.badge}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {t.clinician.zeroLoginNotice}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold flex items-center gap-1.5 border border-slate-700 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>{t.clinician.printIntakeSummary}</span>
          </button>

          <button
            onClick={onBackToPatient}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.clinician.backToPatientView}</span>
          </button>
        </div>
      </div>

      {/* Patient Triage Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Patient</span>
          <p className="text-lg font-black text-slate-900 dark:text-white mt-0.5">{card.patient.name}</p>
          <p className="text-xs text-slate-500">{card.patient.age}Y / {card.patient.gender} • Blood Group: <strong className="text-red-500">{card.patient.bloodGroup}</strong></p>
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Caregiver Contact</span>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">{card.patient.emergencyContact.name}</p>
          <p className="text-xs font-mono text-emerald-600 dark:text-emerald-400 font-bold">{card.patient.emergencyContact.phone}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Access Token Validity</span>
          <p className="text-sm font-mono font-bold text-slate-800 dark:text-slate-200 mt-0.5">{card.token}</p>
          <p className="text-xs font-mono text-red-500 font-bold">Expires: {new Date(card.expiresAt).toLocaleTimeString()}</p>
        </div>

        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Clinical Verification</span>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mt-0.5 flex items-center gap-1">
            <CheckCircle2 className="w-4 h-4" /> Ready for Intake
          </p>
          <p className="text-xs text-slate-500">100% Grounded in Rx</p>
        </div>
      </div>

      {/* High-Priority Warnings for Emergency Room Doctor */}
      <div className="space-y-3">
        <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <AlertOctagon className="w-4 h-4 text-red-500" />
          <span>{t.clinician.highPriorityWarnings}</span>
        </h3>

        {/* Critical Allergy */}
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/40 text-red-950 dark:text-red-100 flex items-start gap-3">
          <AlertOctagon className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-extrabold text-sm">Critical Allergy: Oral NSAIDs / Unspecified Analgesics</h4>
            <p className="text-xs mt-0.5 opacity-90">{t.clinician.uncertaintyCallout}</p>
            <button
              onClick={() => handleInspect('doc_rx_03')}
              className="mt-2 text-xs font-mono font-bold text-red-700 dark:text-red-300 underline flex items-center gap-1"
            >
              <Eye className="w-3.5 h-3.5" /> Inspect Dr. Priya Nair Ortho Rx (Line 4 Contraindication)
            </button>
          </div>
        </div>

        {/* Prescription Conflict */}
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 text-amber-950 dark:text-amber-100 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="font-extrabold text-sm">Dosage Conflict: Amlodipine 5mg vs 10mg</h4>
            <p className="text-xs mt-0.5 opacity-90">{t.clinician.conflictCallout}</p>
            <div className="mt-2 flex items-center gap-2">
              <button
                onClick={() => handleInspect('doc_rx_01')}
                className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-white/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 shadow-xs"
              >
                Inspect Rx 1 (5mg)
              </button>
              <button
                onClick={() => handleInspect('doc_rx_02')}
                className="px-2.5 py-1 text-xs font-mono font-bold rounded-lg bg-white/80 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-300 shadow-xs"
              >
                Inspect Rx 2 (10mg)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Medication Timeline */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Clock className="w-4 h-4 text-sky-500" />
          <span>{t.clinician.medicineTimeline}</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider text-[11px]">
                <th className="py-2.5 px-3">Medicine</th>
                <th className="py-2.5 px-3">Strength</th>
                <th className="py-2.5 px-3">Schedule / Route</th>
                <th className="py-2.5 px-3">Source Evidence</th>
                <th className="py-2.5 px-3">Confirmation Audit</th>
                <th className="py-2.5 px-3 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-800 dark:text-slate-200 font-medium">
              {card.medications.map((med) => (
                <tr key={med.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="py-3 px-3 font-bold text-slate-900 dark:text-white">
                    {med.medicine}
                  </td>
                  <td className="py-3 px-3 font-mono font-bold text-sky-600 dark:text-sky-400">
                    {med.strength}
                  </td>
                  <td className="py-3 px-3">
                    {med.schedule}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-slate-500">
                    {med.source}
                  </td>
                  <td className="py-3 px-3">
                    {med.confirmedBy ? (
                      <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> {med.confirmedBy.name} ({med.confirmedBy.timestamp})
                      </span>
                    ) : (
                      <span className="text-[11px] text-slate-400 italic">Unconfirmed</span>
                    )}
                  </td>
                  <td className="py-3 px-3 text-right">
                    <button
                      onClick={() => handleInspect(med.sourceDocId, med.sourceSnippet)}
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-sky-100 text-sky-600 dark:text-sky-400 transition-colors"
                      title="Inspect original prescription"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Doctor Intake Note & Verification Form */}
      <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <UserCheck className="w-4 h-4 text-emerald-500" />
          <span>{t.clinician.clinicianActionTitle}</span>
        </h3>

        <form onSubmit={handleSaveVerification} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Attending Clinician Name & Designation
              </label>
              <input
                type="text"
                value={doctorName}
                onChange={(e) => setDoctorName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
              {t.clinician.addClinicalNote}
            </label>
            <textarea
              value={doctorNote}
              onChange={(e) => setDoctorNote(e.target.value)}
              rows={3}
              placeholder={t.clinician.notePlaceholder}
              className="w-full p-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-medium text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500"
              required
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            {verifiedSuccess ? (
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" /> {t.clinician.verifiedByDoctor}!
              </span>
            ) : <div />}

            <button
              type="submit"
              className="px-6 py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-extrabold flex items-center gap-2 shadow-md shadow-sky-600/30 transition-all"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{t.clinician.submitVerification}</span>
            </button>
          </div>
        </form>

        {/* Existing Doctor Notes Log */}
        {card.clinicianNotes && card.clinicianNotes.length > 0 && (
          <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Signed Clinical Notes</h4>
            {card.clinicianNotes.map((note, i) => (
              <div key={i} className="p-3 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 text-xs">
                <p className="font-bold text-emerald-900 dark:text-emerald-200">{note.doctorName} • <span className="font-mono opacity-75">{note.timestamp}</span></p>
                <p className="text-slate-700 dark:text-slate-300 mt-1 font-medium italic">"{note.note}"</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Original Source Documents Gallery */}
      <div className="space-y-4">
        <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <FileText className="w-4 h-4 text-sky-500" />
          <span>{t.clinician.originalDocuments}</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {card.documents.map((doc, i) => (
            <div
              key={doc.id}
              onClick={() => handleInspect(doc.id)}
              className="p-3 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm cursor-pointer hover:border-sky-500 transition-all group"
            >
              <div className="relative rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-950 h-32 mb-2">
                {doc.previewUrl && (
                  <img src={doc.previewUrl} alt={doc.name} className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform" />
                )}
                <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-bold gap-1">
                  <Eye className="w-4 h-4" /> Inspect
                </div>
              </div>
              <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{doc.name}</h4>
              <p className="text-[11px] text-slate-500">{doc.doctorName} • {doc.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Document Inspector Modal */}
      <DocumentViewerModal
        document={selectedDocForModal}
        highlightText={highlightSnippet}
        onClose={() => setSelectedDocForModal(null)}
      />

    </div>
  );
};
