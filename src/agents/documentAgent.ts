import { UploadedDocument } from '../types';

export interface DocumentAgentResult {
  parsedDocuments: UploadedDocument[];
  rawTextMap: Record<string, string>;
  linesFound: number;
}

export class DocumentAgent {
  static async processDocuments(docs: UploadedDocument[]): Promise<DocumentAgentResult> {
    // Controlled OCR step: extract exact lines without hallucinating unreadable text
    let linesFound = 0;
    const rawTextMap: Record<string, string> = {};

    for (const doc of docs) {
      if (doc.rawText) {
        const lines = doc.rawText.split('\n').filter(l => l.trim().length > 0);
        linesFound += lines.length;
        rawTextMap[doc.id] = doc.rawText;
      }
    }

    return {
      parsedDocuments: docs,
      rawTextMap,
      linesFound
    };
  }
}
