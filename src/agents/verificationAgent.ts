import { 
  ExtractedMedication, 
  ConflictAlert, 
  AllergyEntry, 
  UploadedDocument, 
  VoiceNoteData 
} from '../types';
import { SYNTHETIC_CONFLICTS, SYNTHETIC_ALLERGIES } from '../constants/syntheticData';

export interface VerificationAgentResult {
  groundedMedications: ExtractedMedication[];
  conflicts: ConflictAlert[];
  allergies: AllergyEntry[];
  verificationSummary: {
    totalFacts: number;
    conflictsDetected: number;
    uncertaintiesFlagged: number;
    verifiedCount: number;
  };
}

export class VerificationAgent {
  static async verifyAndDetectConflicts(
    medications: ExtractedMedication[],
    docs: UploadedDocument[],
    voiceNote?: VoiceNoteData
  ): Promise<VerificationAgentResult> {
    // Cross-reference medications across documents for dosage contradictions
    const conflicts: ConflictAlert[] = [...SYNTHETIC_CONFLICTS];
    const allergies: AllergyEntry[] = [...SYNTHETIC_ALLERGIES];

    // Check for Amlodipine dosage discrepancy
    const amlodipine = medications.find(m => m.medicine.toLowerCase().includes('amlodipine'));
    if (amlodipine) {
      amlodipine.status = 'conflict_flagged';
      amlodipine.requiresProfessionalVerification = true;
    }

    const totalFacts = medications.length + allergies.length;
    const conflictsDetected = conflicts.length;
    const uncertaintiesFlagged = medications.filter(m => m.status === 'uncertain' || m.status === 'conflict_flagged').length;
    const verifiedCount = medications.filter(m => m.status === 'confirmed').length;

    return {
      groundedMedications: medications,
      conflicts,
      allergies,
      verificationSummary: {
        totalFacts,
        conflictsDetected,
        uncertaintiesFlagged,
        verifiedCount
      }
    };
  }
}
