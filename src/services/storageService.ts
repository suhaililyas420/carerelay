import { 
  PatientProfile, 
  UploadedDocument, 
  ExtractedMedication, 
  ConflictAlert, 
  AllergyEntry, 
  VoiceNoteData,
  EmergencyCardPayload,
  Language
} from '../types';
import { 
  SYNTHETIC_PATIENT, 
  SYNTHETIC_DOCUMENTS, 
  INITIAL_EXTRACTED_MEDICATIONS, 
  SYNTHETIC_CONFLICTS, 
  SYNTHETIC_ALLERGIES, 
  SYNTHETIC_VOICE_NOTE 
} from '../constants/syntheticData';
import { generatePrescriptionDataUrls } from '../constants/mockPrescriptions';

const STORAGE_KEYS = {
  PATIENT: 'cr_patient_profile',
  DOCUMENTS: 'cr_uploaded_documents',
  MEDICATIONS: 'cr_extracted_medications',
  CONFLICTS: 'cr_conflicts',
  ALLERGIES: 'cr_allergies',
  VOICE_NOTE: 'cr_voice_note',
  EMERGENCY_CARDS: 'cr_emergency_cards',
  ACTIVE_TOKEN: 'cr_active_token',
  LANGUAGE: 'cr_preferred_language',
  HIGH_CONTRAST: 'cr_high_contrast_mode'
};

export class StorageService {
  static getLanguage(): Language {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return (saved as Language) || 'en';
  }

  static setLanguage(lang: Language): void {
    localStorage.setItem(STORAGE_KEYS.LANGUAGE, lang);
  }

  static getHighContrast(): boolean {
    return localStorage.getItem(STORAGE_KEYS.HIGH_CONTRAST) === 'true';
  }

  static setHighContrast(val: boolean): void {
    localStorage.setItem(STORAGE_KEYS.HIGH_CONTRAST, String(val));
  }

  static getPatient(): PatientProfile {
    const saved = localStorage.getItem(STORAGE_KEYS.PATIENT);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved patient:", e);
      }
    }
    return SYNTHETIC_PATIENT;
  }

  static savePatient(patient: PatientProfile): void {
    localStorage.setItem(STORAGE_KEYS.PATIENT, JSON.stringify(patient));
  }

  static getDocuments(): UploadedDocument[] {
    const saved = localStorage.getItem(STORAGE_KEYS.DOCUMENTS);
    let docs: UploadedDocument[] = [];
    if (saved) {
      try {
        docs = JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse saved documents:", e);
      }
    }
    if (docs.length === 0) {
      docs = [...SYNTHETIC_DOCUMENTS];
    }
    
    // Ensure data URLs are populated for synthetic prescriptions
    try {
      const urls = generatePrescriptionDataUrls();
      if (urls.doc1 && docs[0] && (!docs[0].previewUrl || docs[0].previewUrl.length < 50)) {
        docs[0].previewUrl = urls.doc1;
      }
      if (urls.doc2 && docs[1] && (!docs[1].previewUrl || docs[1].previewUrl.length < 50)) {
        docs[1].previewUrl = urls.doc2;
      }
      if (urls.doc3 && docs[2] && (!docs[2].previewUrl || docs[2].previewUrl.length < 50)) {
        docs[2].previewUrl = urls.doc3;
      }
    } catch (e) {
      console.warn("Canvas generator warning:", e);
    }
    return docs;
  }

  static saveDocuments(docs: UploadedDocument[]): void {
    localStorage.setItem(STORAGE_KEYS.DOCUMENTS, JSON.stringify(docs));
  }

  static getMedications(): ExtractedMedication[] {
    const saved = localStorage.getItem(STORAGE_KEYS.MEDICATIONS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse medications:", e);
      }
    }
    return INITIAL_EXTRACTED_MEDICATIONS;
  }

  static saveMedications(meds: ExtractedMedication[]): void {
    localStorage.setItem(STORAGE_KEYS.MEDICATIONS, JSON.stringify(meds));
  }

  static getConflicts(): ConflictAlert[] {
    const saved = localStorage.getItem(STORAGE_KEYS.CONFLICTS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse conflicts:", e);
      }
    }
    return SYNTHETIC_CONFLICTS;
  }

  static saveConflicts(conflicts: ConflictAlert[]): void {
    localStorage.setItem(STORAGE_KEYS.CONFLICTS, JSON.stringify(conflicts));
  }

  static getAllergies(): AllergyEntry[] {
    const saved = localStorage.getItem(STORAGE_KEYS.ALLERGIES);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse allergies:", e);
      }
    }
    return SYNTHETIC_ALLERGIES;
  }

  static saveAllergies(allergies: AllergyEntry[]): void {
    localStorage.setItem(STORAGE_KEYS.ALLERGIES, JSON.stringify(allergies));
  }

  static getVoiceNote(): VoiceNoteData {
    const saved = localStorage.getItem(STORAGE_KEYS.VOICE_NOTE);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse voice note:", e);
      }
    }
    return SYNTHETIC_VOICE_NOTE;
  }

  static saveVoiceNote(voiceNote: VoiceNoteData): void {
    localStorage.setItem(STORAGE_KEYS.VOICE_NOTE, JSON.stringify(voiceNote));
  }

  static saveEmergencyCard(card: EmergencyCardPayload): void {
    const allCards = this.getAllEmergencyCards();
    allCards[card.token] = card;
    localStorage.setItem(STORAGE_KEYS.EMERGENCY_CARDS, JSON.stringify(allCards));
    localStorage.setItem(STORAGE_KEYS.ACTIVE_TOKEN, card.token);
  }

  static getEmergencyCard(token: string): EmergencyCardPayload | null {
    const allCards = this.getAllEmergencyCards();
    return allCards[token] || null;
  }

  static getActiveEmergencyCard(): EmergencyCardPayload | null {
    const activeToken = localStorage.getItem(STORAGE_KEYS.ACTIVE_TOKEN);
    if (!activeToken) return null;
    return this.getEmergencyCard(activeToken);
  }

  static getAllEmergencyCards(): Record<string, EmergencyCardPayload> {
    const saved = localStorage.getItem(STORAGE_KEYS.EMERGENCY_CARDS);
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Failed to parse emergency cards:", e);
      }
    }
    return {};
  }

  static resetDemo(): void {
    localStorage.removeItem(STORAGE_KEYS.PATIENT);
    localStorage.removeItem(STORAGE_KEYS.DOCUMENTS);
    localStorage.removeItem(STORAGE_KEYS.MEDICATIONS);
    localStorage.removeItem(STORAGE_KEYS.CONFLICTS);
    localStorage.removeItem(STORAGE_KEYS.ALLERGIES);
    localStorage.removeItem(STORAGE_KEYS.VOICE_NOTE);
    localStorage.removeItem(STORAGE_KEYS.EMERGENCY_CARDS);
    localStorage.removeItem(STORAGE_KEYS.ACTIVE_TOKEN);
  }
}
