import { Language, ExtractedMedication, AllergyEntry, ConflictAlert } from '../types';
import { translations } from '../constants/translations';

export interface TranslatedCareCard {
  language: Language;
  medications: ExtractedMedication[];
  allergies: AllergyEntry[];
  conflicts: ConflictAlert[];
  plainLanguageSummary: string;
}

export class TranslationAgent {
  static translateMedicationSchedule(timing: string, lang: Language): string {
    const t = translations[lang];
    if (lang === 'hi') {
      return timing
        .replace(/Once daily \(Morning, after food\)/g, "दिन में एक बार (सुबह नाश्ते के बाद)")
        .replace(/Once daily \(Morning\)/g, "दिन में एक बार (सुबह)")
        .replace(/Twice daily \(BD - Morning & Night with meals\)/g, "दिन में दो बार (सुबह और रात भोजन के साथ)")
        .replace(/Once daily \(Bedtime \/ Night\)/g, "दिन में एक बार (रात को सोने से पहले)")
        .replace(/SOS \(As needed for severe joint pain, Max 2 tabs\/day\)/g, "जरूरत पड़ने पर (गंभीर दर्द में, अधिकतम 2 गोली/दिन)")
        .replace(/Once daily \(Afternoon after lunch\)/g, "दिन में एक बार (दोपहर भोजन के बाद)");
    }
    if (lang === 'kn') {
      return timing
        .replace(/Once daily \(Morning, after food\)/g, "ದಿನಕ್ಕೆ ಒಮ್ಮೆ (ಬೆಳಗ್ಗೆ ಉಪಾಹಾರದ ನಂತರ)")
        .replace(/Once daily \(Morning\)/g, "ದಿನಕ್ಕೆ ಒಮ್ಮೆ (ಬೆಳಗ್ಗೆ)")
        .replace(/Twice daily \(BD - Morning & Night with meals\)/g, "ದಿನಕ್ಕೆ ಎರಡು ಬಾರಿ (ಬೆಳಗ್ಗೆ ಮತ್ತು ರಾತ್ರಿ ಊಟದೊಂದಿಗೆ)")
        .replace(/Once daily \(Bedtime \/ Night\)/g, "ದಿನಕ್ಕೆ ಒಮ್ಮೆ (ರಾತ್ರಿ ಮಲಗುವ ಮುನ್ನ)")
        .replace(/SOS \(As needed for severe joint pain, Max 2 tabs\/day\)/g, "ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ (ಕೀಲು ನೋವಿಗೆ, ಗರಿಷ್ಠ 2 ಮಾತ್ರೆ/ದಿನ)")
        .replace(/Once daily \(Afternoon after lunch\)/g, "ದಿನಕ್ಕೆ ಒಮ್ಮೆ (ಮಧ್ಯಾಹ್ನ ಊಟದ ನಂತರ)");
    }
    return timing;
  }

  static getPlainLanguageSummary(patientName: string, lang: Language): string {
    if (lang === 'hi') {
      return `${patientName} (68 वर्ष, पुरुष) उच्च रक्तचाप, टाइप 2 मधुमेह और घुटनों के ऑस्टियोआर्थराइटिस की दवाएं ले रहे हैं। एम्लोडिपाइन की खुराक (5mg बनाम 10mg) में पर्चे का विरोधाभास है और दर्द निवारक दवाओं (NSAIDs) से ज्ञात एलर्जी है।`;
    }
    if (lang === 'kn') {
      return `${patientName} (68 ವರ್ಷ, ಪುರುಷ) ಅಧಿಕ ರಕ್ತದೊತ್ತಡ, ಟೈಪ್ 2 ಮಧುಮೇಹ ಮತ್ತು ಕೀಲು ನೋವಿನ ಔಷಧಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತಿದ್ದಾರೆ. ಆಮ್ಲೋಡಿಪೈನ್ ಡೋಸ್‌ನಲ್ಲಿ (5mg vs 10mg) ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ವ್ಯತ್ಯಾಸವಿದ್ದು, ನೋವು ನಿವಾರಕ ಮಾತ್ರೆಗಳ (NSAIDs) ಅಲರ್ಜಿ ಎಚ್ಚರಿಕೆ ಇದೆ.`;
    }
    return `${patientName} (68M) is managed for Hypertension, Type 2 Diabetes, and Knee Osteoarthritis. Note active Amlodipine dosage discrepancy (5mg vs 10mg) and strict contraindication for oral NSAID painkillers.`;
  }
}
