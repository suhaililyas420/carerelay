import { VoiceNoteData } from '../types';

export interface VoiceAgentResult {
  transcript: string;
  detectedLanguage: string;
  ambiguities: string[];
  uncertaintyFlags: {
    morningDoseUncertain: boolean;
    allergyUncertain: boolean;
  };
}

export class VoiceAgent {
  static async processVoiceNote(voiceNote?: VoiceNoteData, fallbackText?: string): Promise<VoiceAgentResult> {
    const text = voiceNote?.transcript || fallbackText || "";
    const lower = text.toLowerCase();

    const morningDoseUncertain = lower.includes("morning") || lower.includes("not sure which one") || lower.includes("not sure");
    const allergyUncertain = lower.includes("allergic") || lower.includes("painkiller") || lower.includes("allergy");

    const ambiguities: string[] = [];
    if (morningDoseUncertain) {
      ambiguities.push("Caregiver uncertain if morning doses were consumed today.");
    }
    if (allergyUncertain) {
      ambiguities.push("Caregiver mentions allergy to unspecified painkiller (NSAIDs suspected).");
    }

    return {
      transcript: text,
      detectedLanguage: voiceNote?.detectedLanguage || "English (Indian Context)",
      ambiguities,
      uncertaintyFlags: {
        morningDoseUncertain,
        allergyUncertain
      }
    };
  }
}
