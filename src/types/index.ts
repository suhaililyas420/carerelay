export type Language = 'en' | 'hi' | 'kn';

export interface EmergencyContact {
  name: string;
  relation: string;
  phone: string;
}

export interface PatientProfile {
  id: string;
  name: string;
  age: number;
  gender: string;
  bloodGroup: string;
  emergencyContact: EmergencyContact;
  preferredLanguage: Language;
  knownAllergies: string[];
  existingConditions: string[];
  createdAt: string;
}

export type DocumentCategory = 'prescription' | 'discharge_summary' | 'lab_report' | 'voice_note' | 'text_fallback';

export interface BoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  text: string;
}

export interface UploadedDocument {
  id: string;
  category: DocumentCategory;
  name: string;
  doctorName?: string;
  clinicName?: string;
  date?: string;
  previewUrl: string;
  fileType: string;
  sizeBytes: number;
  uploadedAt: string;
  rawText: string;
  boundingBoxes: BoundingBox[];
  isSynthetic?: boolean;
}

export type MedicationStatus = 
  | 'needs_confirmation'
  | 'confirmed'
  | 'uncertain'
  | 'conflict_flagged';

export interface MedicationTiming {
  morning: boolean;
  afternoon: boolean;
  evening: boolean;
  night: boolean;
  sos: boolean;
  instructions: string;
}

export interface ConfirmationAudit {
  name: string;
  role: 'caregiver' | 'patient' | 'doctor' | 'pharmacist';
  timestamp: string;
  action: 'confirmed' | 'edited' | 'flagged_for_clinician';
  notes?: string;
}

export interface ExtractedMedication {
  id: string;
  medicine: string;
  genericName?: string;
  strength: string;
  schedule: string;
  timing: MedicationTiming;
  source: string;
  sourceDocId: string;
  sourceDocName: string;
  sourceSnippet: string;
  confidence: number;
  status: MedicationStatus;
  confirmedBy?: ConfirmationAudit;
  conflictWith?: {
    docId: string;
    docName: string;
    conflictingDetail: string;
    reason: string;
  };
  clinicalNotes?: string;
  requiresProfessionalVerification: boolean;
}

export type ConflictSeverity = 'high' | 'medium' | 'low';

export interface ConflictAlert {
  id: string;
  type: 'dosage_conflict' | 'allergy_risk' | 'intake_uncertainty' | 'frequency_mismatch';
  title: string;
  description: string;
  severity: ConflictSeverity;
  involvedItems: string[];
  sourceDocs: string[];
  recommendedAction: string;
  resolved: boolean;
  resolutionNote?: string;
}

export interface AllergyEntry {
  id: string;
  allergen: string;
  severity: 'high' | 'medium' | 'unknown';
  source: string;
  sourceSnippet: string;
  confidence: number;
  status: MedicationStatus;
  confirmedBy?: ConfirmationAudit;
  requiresProfessionalVerification: boolean;
}

export interface VoiceNoteData {
  id: string;
  durationSeconds: number;
  audioBlobUrl?: string;
  transcript: string;
  detectedLanguage: string;
  extractedAmbiguities: string[];
  timestamp: string;
}

export type AgentRole = 
  | 'DocumentAgent'
  | 'VoiceAgent'
  | 'ExtractionAgent'
  | 'VerificationAgent'
  | 'TranslationAgent'
  | 'AccessAgent';

export interface AgentStep {
  id: AgentRole;
  name: string;
  roleDescription: string;
  state: 'idle' | 'running' | 'completed' | 'error';
  message: string;
  factsExtracted?: number;
  uncertaintiesFlagged?: number;
  durationMs?: number;
}

export interface EmergencyCardPayload {
  token: string;
  patient: PatientProfile;
  medications: ExtractedMedication[];
  allergies: AllergyEntry[];
  conflicts: ConflictAlert[];
  voiceNote?: VoiceNoteData;
  documents: UploadedDocument[];
  createdAt: string;
  expiresAt: string;
  durationMinutes: number;
  clinicianVerified: boolean;
  clinicianNotes: {
    doctorName: string;
    timestamp: string;
    note: string;
  }[];
}
