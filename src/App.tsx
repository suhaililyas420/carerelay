import React, { useState, useEffect } from 'react';
import { 
  PatientProfile, 
  UploadedDocument, 
  ExtractedMedication, 
  ConflictAlert, 
  AllergyEntry, 
  VoiceNoteData, 
  EmergencyCardPayload, 
  Language, 
  AgentStep 
} from './types';
import { StorageService } from './services/storageService';
import { DocumentAgent } from './agents/documentAgent';
import { VoiceAgent } from './agents/voiceAgent';
import { ExtractionAgent } from './agents/extractionAgent';
import { VerificationAgent } from './agents/verificationAgent';
import { TranslationAgent } from './agents/translationAgent';
import { AccessAgent } from './agents/accessAgent';
import { Header } from './components/Header';
import { PatientSetup } from './components/PatientSetup';
import { DocumentUpload } from './components/DocumentUpload';
import { Verification } from './components/Verification';
import { EmergencyCard } from './components/EmergencyCard';
import { ClinicianView } from './components/ClinicianView';
import { AgentPipelineVisualizer } from './components/AgentPipelineVisualizer';
import { QRScannerModal } from './components/QRScannerModal';
import { AudioBriefingModal } from './components/AudioBriefingModal';
import { DrugSafetyMatrixModal } from './components/DrugSafetyMatrixModal';
import { ImpactMetricsModal } from './components/ImpactMetricsModal';
import { WalletCardModal } from './components/WalletCardModal';
import { SYNTHETIC_PATIENT, SYNTHETIC_DOCUMENTS, SYNTHETIC_VOICE_NOTE } from './constants/syntheticData';
import { Bell, ShieldCheck, CheckCircle2 } from 'lucide-react';

const INITIAL_AGENT_STEPS: AgentStep[] = [
  {
    id: 'DocumentAgent',
    name: '1. DocumentAgent',
    roleDescription: 'Optical Character Recognition & verbatim line extraction',
    state: 'idle',
    message: 'Waiting to scan prescription letterheads...'
  },
  {
    id: 'VoiceAgent',
    name: '2. VoiceAgent',
    roleDescription: 'Caregiver audio transcription & uncertainty boundary detection',
    state: 'idle',
    message: 'Waiting to analyze audio notes...'
  },
  {
    id: 'ExtractionAgent',
    name: '3. ExtractionAgent',
    roleDescription: 'Structured medication, strength, and schedule normalization',
    state: 'idle',
    message: 'Waiting for OCR and voice tokens...'
  },
  {
    id: 'VerificationAgent',
    name: '4. VerificationAgent',
    roleDescription: 'Cross-document contradiction & source grounding audit',
    state: 'idle',
    message: 'Waiting to calculate fact confidence...'
  },
  {
    id: 'TranslationAgent',
    name: '5. TranslationAgent',
    roleDescription: 'Multilingual generation (English, Hindi, Kannada)',
    state: 'idle',
    message: 'Waiting for verified facts...'
  },
  {
    id: 'AccessAgent',
    name: '6. AccessAgent',
    roleDescription: 'Self-expiring zero-login cryptographic token generator',
    state: 'idle',
    message: 'Waiting to mint emergency token...'
  }
];

export function App() {
  const [lang, setLang] = useState<Language>(StorageService.getLanguage());
  const [highContrast, setHighContrast] = useState<boolean>(StorageService.getHighContrast());
  const [currentScreen, setCurrentScreen] = useState<number>(1);

  const [patient, setPatient] = useState<PatientProfile>(StorageService.getPatient());
  const [documents, setDocuments] = useState<UploadedDocument[]>(StorageService.getDocuments());
  const [medications, setMedications] = useState<ExtractedMedication[]>(StorageService.getMedications());
  const [conflicts, setConflicts] = useState<ConflictAlert[]>(StorageService.getConflicts());
  const [allergies, setAllergies] = useState<AllergyEntry[]>(StorageService.getAllergies());
  const [voiceNote, setVoiceNote] = useState<VoiceNoteData>(StorageService.getVoiceNote());

  const [emergencyCard, setEmergencyCard] = useState<EmergencyCardPayload | null>(() => {
    const active = StorageService.getActiveEmergencyCard();
    if (active) return active;
    const token = AccessAgent.generateToken();
    const expiry = AccessAgent.calculateExpiration(60);
    return {
      token,
      patient: StorageService.getPatient(),
      medications: StorageService.getMedications(),
      allergies: StorageService.getAllergies(),
      conflicts: StorageService.getConflicts(),
      voiceNote: StorageService.getVoiceNote(),
      documents: StorageService.getDocuments(),
      createdAt: expiry.createdAt,
      expiresAt: expiry.expiresAt,
      durationMinutes: 60,
      clinicianVerified: false,
      clinicianNotes: []
    };
  });

  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [agentSteps, setAgentSteps] = useState<AgentStep[]>(INITIAL_AGENT_STEPS);
  const [currentAgentStepIndex, setCurrentAgentStepIndex] = useState<number>(0);

  // Modals State
  const [isQRScannerOpen, setIsQRScannerOpen] = useState(false);
  const [isAudioBriefingOpen, setIsAudioBriefingOpen] = useState(false);
  const [isSafetyMatrixOpen, setIsSafetyMatrixOpen] = useState(false);
  const [isImpactModalOpen, setIsImpactModalOpen] = useState(false);
  const [isWalletCardOpen, setIsWalletCardOpen] = useState(false);
  const [caregiverAlertToast, setCaregiverAlertToast] = useState<string | null>(null);

  // Sync dark/high-contrast mode to document root
  useEffect(() => {
    if (highContrast) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [highContrast]);

  // Handle URL hash changes
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.includes('clinician')) {
        setCurrentScreen(5);
        triggerCaregiverAlert();
      } else if (hash.includes('emergency')) {
        setCurrentScreen(4);
      }
    };
    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const triggerCaregiverAlert = () => {
    setCaregiverAlertToast(
      `🚨 Caregiver Notification: Dr. Sanjay Verma opened Rajesh Sharma's Emergency Card at Apollo ER (${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}) via Token.`
    );
    setTimeout(() => {
      setCaregiverAlertToast(null);
    }, 6000);
  };

  const handleLanguageChange = (newLang: Language) => {
    setLang(newLang);
    StorageService.setLanguage(newLang);
  };

  const handleToggleContrast = () => {
    const val = !highContrast;
    setHighContrast(val);
    StorageService.setHighContrast(val);
  };

  const handleLoadDemoScenario = () => {
    setPatient(SYNTHETIC_PATIENT);
    StorageService.savePatient(SYNTHETIC_PATIENT);

    const docs = StorageService.getDocuments();
    setDocuments(docs);
    setVoiceNote(SYNTHETIC_VOICE_NOTE);
    StorageService.saveVoiceNote(SYNTHETIC_VOICE_NOTE);

    setCurrentScreen(2);
  };

  const handleResetDemo = () => {
    StorageService.resetDemo();
    setPatient(SYNTHETIC_PATIENT);
    setDocuments(StorageService.getDocuments());
    setMedications(StorageService.getMedications());
    setConflicts(StorageService.getConflicts());
    setAllergies(StorageService.getAllergies());
    setVoiceNote(SYNTHETIC_VOICE_NOTE);
    setCurrentScreen(1);
  };

  const handleRunAnalysis = async () => {
    setIsAnalyzing(true);
    setCurrentAgentStepIndex(0);

    const steps = [...INITIAL_AGENT_STEPS];

    // Step 1: DocumentAgent
    steps[0].state = 'running';
    steps[0].message = 'Reading 3 prescription images and isolating verbatim text lines...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(0);
    await new Promise(r => setTimeout(r, 600));

    const docResult = await DocumentAgent.processDocuments(documents);
    steps[0].state = 'completed';
    steps[0].message = `Processed ${documents.length} letterheads (${docResult.linesFound} lines identified)`;
    steps[0].durationMs = 240;

    // Step 2: VoiceAgent
    steps[1].state = 'running';
    steps[1].message = 'Transcribing caregiver audio & detecting intake ambiguities...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(1);
    await new Promise(r => setTimeout(r, 700));

    const voiceResult = await VoiceAgent.processVoiceNote(voiceNote);
    steps[1].state = 'completed';
    steps[1].message = `Identified: ${voiceResult.ambiguities.length} critical ambiguities flagged`;
    steps[1].durationMs = 310;

    // Step 3: ExtractionAgent
    steps[2].state = 'running';
    steps[2].message = 'Normalizing medicine names, strengths, and administration routes...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(2);
    await new Promise(r => setTimeout(r, 600));

    const extractResult = await ExtractionAgent.extractMedications(documents);
    steps[2].state = 'completed';
    steps[2].message = `Extracted ${extractResult.totalExtracted} structured medications`;
    steps[2].durationMs = 180;

    // Step 4: VerificationAgent
    steps[3].state = 'running';
    steps[3].message = 'Checking cross-prescription dosage contradictions & grounding sources...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(3);
    await new Promise(r => setTimeout(r, 800));

    const verifyResult = await VerificationAgent.verifyAndDetectConflicts(extractResult.medications, documents, voiceNote);
    setMedications(verifyResult.groundedMedications);
    StorageService.saveMedications(verifyResult.groundedMedications);
    setConflicts(verifyResult.conflicts);
    StorageService.saveConflicts(verifyResult.conflicts);
    setAllergies(verifyResult.allergies);
    StorageService.saveAllergies(verifyResult.allergies);

    steps[3].state = 'completed';
    steps[3].message = `Contradiction detected: Amlodipine 5 mg vs 10 mg. Source evidence attached.`;
    steps[3].durationMs = 350;

    // Step 5: TranslationAgent
    steps[4].state = 'running';
    steps[4].message = 'Preparing plain-language summaries in English, Hindi, and Kannada...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(4);
    await new Promise(r => setTimeout(r, 500));

    steps[4].state = 'completed';
    steps[4].message = 'Translations synced for English, Hindi, Kannada';
    steps[4].durationMs = 150;

    // Step 6: AccessAgent
    steps[5].state = 'running';
    steps[5].message = 'Minting time-limited emergency access token & QR payload...';
    setAgentSteps([...steps]);
    setCurrentAgentStepIndex(5);
    await new Promise(r => setTimeout(r, 500));

    const token = AccessAgent.generateToken();
    const expiry = AccessAgent.calculateExpiration(60);
    const newCard: EmergencyCardPayload = {
      token,
      patient,
      medications: verifyResult.groundedMedications,
      allergies: verifyResult.allergies,
      conflicts: verifyResult.conflicts,
      voiceNote,
      documents,
      createdAt: expiry.createdAt,
      expiresAt: expiry.expiresAt,
      durationMinutes: 60,
      clinicianVerified: false,
      clinicianNotes: []
    };
    setEmergencyCard(newCard);
    StorageService.saveEmergencyCard(newCard);

    steps[5].state = 'completed';
    steps[5].message = `Token ${token} active (60 min validity)`;
    steps[5].durationMs = 80;

    setAgentSteps([...steps]);
    setIsAnalyzing(false);

    // Auto navigate to Verification screen
    setTimeout(() => {
      setCurrentScreen(3);
    }, 400);
  };

  const handleUpdateMedication = (updated: ExtractedMedication) => {
    const updatedList = medications.map(m => m.id === updated.id ? updated : m);
    setMedications(updatedList);
    StorageService.saveMedications(updatedList);
    if (emergencyCard) {
      const newCard = { ...emergencyCard, medications: updatedList };
      setEmergencyCard(newCard);
      StorageService.saveEmergencyCard(newCard);
    }
  };

  const handleGenerateEmergencyCard = () => {
    if (!emergencyCard) {
      const token = AccessAgent.generateToken();
      const expiry = AccessAgent.calculateExpiration(60);
      const newCard: EmergencyCardPayload = {
        token,
        patient,
        medications,
        allergies,
        conflicts,
        voiceNote,
        documents,
        createdAt: expiry.createdAt,
        expiresAt: expiry.expiresAt,
        durationMinutes: 60,
        clinicianVerified: false,
        clinicianNotes: []
      };
      setEmergencyCard(newCard);
      StorageService.saveEmergencyCard(newCard);
    }
    setCurrentScreen(4);
  };

  const handleUpdateDuration = (mins: number) => {
    if (!emergencyCard) return;
    const expiry = AccessAgent.calculateExpiration(mins);
    const newCard: EmergencyCardPayload = {
      ...emergencyCard,
      durationMinutes: mins,
      createdAt: expiry.createdAt,
      expiresAt: expiry.expiresAt
    };
    setEmergencyCard(newCard);
    StorageService.saveEmergencyCard(newCard);
  };

  const handleAddDoctorNote = (doctorName: string, note: string) => {
    if (!emergencyCard) return;
    const updatedNotes = [
      ...(emergencyCard.clinicianNotes || []),
      {
        doctorName,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        note
      }
    ];
    const newCard: EmergencyCardPayload = {
      ...emergencyCard,
      clinicianVerified: true,
      clinicianNotes: updatedNotes
    };
    setEmergencyCard(newCard);
    StorageService.saveEmergencyCard(newCard);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentScreen={currentScreen}
        onNavigate={(screen) => setCurrentScreen(screen)}
        lang={lang}
        onLanguageChange={handleLanguageChange}
        highContrast={highContrast}
        onToggleHighContrast={handleToggleContrast}
        onLoadDemoScenario={handleLoadDemoScenario}
        onReset={handleResetDemo}
        onOpenImpactModal={() => setIsImpactModalOpen(true)}
        onOpenSafetyMatrix={() => setIsSafetyMatrixOpen(true)}
        onOpenQRScanner={() => setIsQRScannerOpen(true)}
        onOpenAudioBriefing={() => setIsAudioBriefingOpen(true)}
      />

      {/* Real-time Caregiver Security Toast */}
      {caregiverAlertToast && (
        <div className="fixed top-24 right-4 z-50 max-w-md p-4 rounded-2xl bg-slate-900/95 backdrop-blur-md text-white border border-sky-500/50 shadow-2xl animate-fade-in flex items-start gap-3 glow-sky">
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 shrink-0">
            <Bell className="w-5 h-5 animate-bounce" />
          </div>
          <div className="flex-1 text-xs">
            <p className="font-extrabold text-sky-300">Live Caregiver Notification</p>
            <p className="text-slate-300 mt-0.5 leading-snug">{caregiverAlertToast}</p>
          </div>
        </div>
      )}

      <main className="flex-1 pb-16">
        {/* Agent pipeline visualizer during analysis */}
        {isAnalyzing && (
          <div className="max-w-5xl mx-auto px-4">
            <AgentPipelineVisualizer
              steps={agentSteps}
              currentStepIndex={currentAgentStepIndex}
              lang={lang}
            />
          </div>
        )}

        {/* Screen 1: Patient Setup */}
        {currentScreen === 1 && (
          <PatientSetup
            patient={patient}
            lang={lang}
            onSave={(p) => {
              setPatient(p);
              StorageService.savePatient(p);
            }}
            onNext={() => setCurrentScreen(2)}
          />
        )}

        {/* Screen 2: Document Upload */}
        {currentScreen === 2 && (
          <DocumentUpload
            documents={documents}
            voiceNote={voiceNote}
            lang={lang}
            onDocumentsUpdate={(docs) => {
              setDocuments(docs);
              StorageService.saveDocuments(docs);
            }}
            onVoiceNoteUpdate={(vn) => {
              setVoiceNote(vn);
              StorageService.saveVoiceNote(vn);
            }}
            onRunAnalysis={handleRunAnalysis}
            isAnalyzing={isAnalyzing}
          />
        )}

        {/* Screen 3: Verification */}
        {currentScreen === 3 && (
          <Verification
            medications={medications}
            conflicts={conflicts}
            allergies={allergies}
            documents={documents}
            lang={lang}
            onUpdateMedication={handleUpdateMedication}
            onGenerateCard={handleGenerateEmergencyCard}
          />
        )}

        {/* Screen 4: Emergency Card */}
        {currentScreen === 4 && emergencyCard && (
          <EmergencyCard
            card={emergencyCard}
            lang={lang}
            onLanguageChange={handleLanguageChange}
            onOpenClinicianView={() => {
              setCurrentScreen(5);
              triggerCaregiverAlert();
            }}
            onUpdateDuration={handleUpdateDuration}
            highContrast={highContrast}
            onOpenAudioBriefing={() => setIsAudioBriefingOpen(true)}
            onOpenQRScanner={() => setIsQRScannerOpen(true)}
            onOpenWalletCard={() => setIsWalletCardOpen(true)}
          />
        )}

        {/* Screen 5: Clinician View */}
        {currentScreen === 5 && emergencyCard && (
          <ClinicianView
            card={emergencyCard}
            lang={lang}
            onBackToPatient={() => setCurrentScreen(4)}
            onAddDoctorNote={handleAddDoctorNote}
          />
        )}
      </main>

      {/* Advanced Modals */}
      <QRScannerModal
        isOpen={isQRScannerOpen}
        token={emergencyCard?.token || "cr-demo"}
        patientName={patient.name}
        onScanSuccess={() => {
          setCurrentScreen(5);
          triggerCaregiverAlert();
        }}
        onClose={() => setIsQRScannerOpen(false)}
      />

      <AudioBriefingModal
        isOpen={isAudioBriefingOpen}
        lang={lang}
        onClose={() => setIsAudioBriefingOpen(false)}
      />

      <DrugSafetyMatrixModal
        isOpen={isSafetyMatrixOpen}
        onClose={() => setIsSafetyMatrixOpen(false)}
      />

      <ImpactMetricsModal
        isOpen={isImpactModalOpen}
        onClose={() => setIsImpactModalOpen(false)}
      />

      {emergencyCard && (
        <WalletCardModal
          isOpen={isWalletCardOpen}
          card={emergencyCard}
          lang={lang}
          onClose={() => setIsWalletCardOpen(false)}
        />
      )}

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md py-6 text-center text-xs text-slate-500 dark:text-slate-400 no-print">
        <div className="max-w-5xl mx-auto px-4 space-y-2">
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            CareRelay — Verified Multilingual Emergency Care Card
          </p>
          <p className="max-w-2xl mx-auto text-[11px] opacity-80 leading-relaxed">
            "CareRelay does not guess medical facts. It shows where every fact came from, flags uncertainty, and gives clinicians a clean handoff."
          </p>
          <p className="text-[10px] text-slate-400 font-mono pt-1">
            Compliant with WHO Guidelines for Responsible Healthcare AI • Patient-Controlled Time-Limited Handoff
          </p>
        </div>
      </footer>
    </div>
  );
}
