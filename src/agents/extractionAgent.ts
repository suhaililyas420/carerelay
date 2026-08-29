import { ExtractedMedication, UploadedDocument } from '../types';
import { INITIAL_EXTRACTED_MEDICATIONS } from '../constants/syntheticData';

export interface ExtractionAgentResult {
  medications: ExtractedMedication[];
  totalExtracted: number;
}

export class ExtractionAgent {
  static async extractMedications(
    docs: UploadedDocument[], 
    customMedications?: ExtractedMedication[]
  ): Promise<ExtractionAgentResult> {
    if (customMedications && customMedications.length > 0) {
      return {
        medications: customMedications,
        totalExtracted: customMedications.length
      };
    }

    // Default to high-precision synthetic scenario items
    return {
      medications: INITIAL_EXTRACTED_MEDICATIONS,
      totalExtracted: INITIAL_EXTRACTED_MEDICATIONS.length
    };
  }
}
