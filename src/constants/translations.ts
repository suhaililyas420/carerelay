import { Language } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  strongestDemoLine: string;
  safetyDisclaimer: string;
  clinicalVerificationNotice: string;
  nav: {
    patientSetup: string;
    documentUpload: string;
    verification: string;
    emergencyCard: string;
    clinicianView: string;
    loadDemoScenario: string;
    resetDemo: string;
  };
  patientSetup: {
    title: string;
    subtitle: string;
    name: string;
    namePlaceholder: string;
    age: string;
    gender: string;
    genderMale: string;
    genderFemale: string;
    genderOther: string;
    bloodGroup: string;
    preferredLanguage: string;
    emergencyContact: string;
    contactName: string;
    contactRelation: string;
    contactPhone: string;
    knownAllergies: string;
    knownAllergiesPlaceholder: string;
    existingConditions: string;
    existingConditionsPlaceholder: string;
    saveAndContinue: string;
    demoNote: string;
    fillSampleData: string;
  };
  upload: {
    title: string;
    subtitle: string;
    prescriptionsTab: string;
    voiceTab: string;
    pdfTab: string;
    textFallbackTab: string;
    syntheticSamplesTitle: string;
    syntheticSamplesSubtitle: string;
    clickToAnalyze: string;
    dragDrop: string;
    orBrowse: string;
    recordVoiceNote: string;
    recording: string;
    stopRecording: string;
    playVoiceNote: string;
    voiceTranscript: string;
    sampleVoicePrompt: string;
    sampleVoiceText: string;
    usePresetVoiceNote: string;
    textFallbackPlaceholder: string;
    analyzeWithAgents: string;
    analyzing: string;
    docsSelected: string;
  };
  agentSteps: {
    documentAgent: string;
    documentAgentDesc: string;
    voiceAgent: string;
    voiceAgentDesc: string;
    extractionAgent: string;
    extractionAgentDesc: string;
    verificationAgent: string;
    verificationAgentDesc: string;
    translationAgent: string;
    translationAgentDesc: string;
    accessAgent: string;
    accessAgentDesc: string;
  };
  verification: {
    title: string;
    subtitle: string;
    conflictDetectedTitle: string;
    conflictDetectedDesc: string;
    uncertaintyDetectedTitle: string;
    uncertaintyDetectedDesc: string;
    medicineCardTitle: string;
    medicine: string;
    strength: string;
    schedule: string;
    timing: string;
    source: string;
    confidence: string;
    status: string;
    confirmedBy: string;
    actions: string;
    confirmFact: string;
    confirmed: string;
    editFact: string;
    flagForClinician: string;
    viewOriginalSource: string;
    generateEmergencyCard: string;
    allFactsReviewed: string;
    whoConfirmedLabel: string;
    needsPatientConfirmation: string;
    uncertainNeedsClinician: string;
    conflictingPrescription: string;
    confirmedByCaregiver: string;
    morningDoseUncertainty: string;
    painkillerAllergyUncertainty: string;
  };
  emergencyCard: {
    title: string;
    badge: string;
    patientDetails: string;
    ageGender: string;
    bloodGroup: string;
    emergencyCall: string;
    whatsappShare: string;
    allergiesAlertTitle: string;
    allergiesSub: string;
    verifiedMedicinesTitle: string;
    morning: string;
    afternoon: string;
    evening: string;
    bedtime: string;
    sosAsNeeded: string;
    existingConditionsTitle: string;
    sourceGroundingBadge: string;
    qrInstructions: string;
    temporaryLinkExpiresIn: string;
    openClinicianPortal: string;
    printCard: string;
    copyLink: string;
    linkCopied: string;
    highContrastMode: string;
    normalMode: string;
    expiryOptions: string;
    mins15: string;
    hour1: string;
    hours24: string;
  };
  clinician: {
    title: string;
    badge: string;
    zeroLoginNotice: string;
    triageSummary: string;
    highPriorityWarnings: string;
    conflictCallout: string;
    uncertaintyCallout: string;
    medicineTimeline: string;
    sourceAuditTrail: string;
    originalDocuments: string;
    inspectDocument: string;
    whoConfirmedWhat: string;
    clinicianActionTitle: string;
    addClinicalNote: string;
    notePlaceholder: string;
    submitVerification: string;
    verifiedByDoctor: string;
    doctorVerifiedBadge: string;
    printIntakeSummary: string;
    backToPatientView: string;
    tokenValidUntil: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "CareRelay",
    tagline: "Verified, Multilingual Emergency Care Card",
    strongestDemoLine: "CareRelay does not guess medical facts. It shows where every fact came from, flags uncertainty, and gives clinicians a clean handoff.",
    safetyDisclaimer: "WHO Safety Compliant: Non-prescriptive, patient-controlled, grounded in source documents, and exposes uncertainty.",
    clinicalVerificationNotice: "Information requires clinical verification before emergency administration.",
    nav: {
      patientSetup: "1. Patient Setup",
      documentUpload: "2. Document Upload",
      verification: "3. Verification",
      emergencyCard: "4. Emergency Card",
      clinicianView: "5. Clinician View",
      loadDemoScenario: "⚡ Load Hackathon Demo Scenario",
      resetDemo: "🔄 Reset Demo"
    },
    patientSetup: {
      title: "Patient & Caregiver Setup",
      subtitle: "Enter patient details and preferred language. Data is processed locally and strictly patient-controlled.",
      name: "Full Name",
      namePlaceholder: "e.g. Rajesh Sharma",
      age: "Age",
      gender: "Gender",
      genderMale: "Male",
      genderFemale: "Female",
      genderOther: "Other",
      bloodGroup: "Blood Group",
      preferredLanguage: "Preferred Language",
      emergencyContact: "Emergency Contact",
      contactName: "Contact Person Name",
      contactRelation: "Relation",
      contactPhone: "Phone Number",
      knownAllergies: "Known Allergies (if any)",
      knownAllergiesPlaceholder: "e.g. Painkiller allergy (type uncertain), Penicillin",
      existingConditions: "Existing Chronic Conditions",
      existingConditionsPlaceholder: "e.g. Hypertension (5 yrs), Type 2 Diabetes Mellitus",
      saveAndContinue: "Save & Proceed to Upload",
      demoNote: "Synthetic fictional data used for hackathon testing.",
      fillSampleData: "Auto-fill Rajesh Sharma Persona (68M)"
    },
    upload: {
      title: "Multi-Modal Document & Voice Intake",
      subtitle: "Upload prescription images, PDFs, caregiver voice notes, or use text fallback. The pipeline will trace every extracted fact.",
      prescriptionsTab: "Prescription Images",
      voiceTab: "Caregiver Voice Note",
      pdfTab: "Discharge / PDF Docs",
      textFallbackTab: "Text Input Fallback",
      syntheticSamplesTitle: "3 Pre-loaded Synthetic Prescriptions (Indian Clinic Scenario)",
      syntheticSamplesSubtitle: "Simulating 2 cardiology prescriptions with conflicting Amlodipine dosages + 1 orthopedic prescription.",
      clickToAnalyze: "Analyze Documents & Voice Note with AI Agents",
      dragDrop: "Drag and drop prescription photos or PDF files here",
      orBrowse: "or click to browse files from device",
      recordVoiceNote: "Record Caregiver Voice Note",
      recording: "Listening & recording waveform...",
      stopRecording: "Stop Recording",
      playVoiceNote: "Play Recorded Audio",
      voiceTranscript: "Audio Transcript",
      sampleVoicePrompt: "Hackathon Demo Voice Note:",
      sampleVoiceText: '"My father takes these medicines, but I am not sure which one he took this morning. He is allergic to some painkiller."',
      usePresetVoiceNote: "Use Synthetic Demo Voice Note",
      textFallbackPlaceholder: "Enter medication or history notes manually if OCR/speech is unavailable...",
      analyzeWithAgents: "Run Multi-Agent Extraction & Verification",
      analyzing: "Running controlled multi-agent pipeline...",
      docsSelected: "documents / inputs ready for analysis"
    },
    agentSteps: {
      documentAgent: "DocumentAgent: Optical character recognition & bounding line extraction",
      documentAgentDesc: "Reads handwritten & printed clinic letterheads without guessing unreadable text.",
      voiceAgent: "VoiceAgent: Audio transcription & uncertainty boundary detection",
      voiceAgentDesc: "Transcribes caregiver audio and flags intake ambiguity & allergy uncertainties.",
      extractionAgent: "ExtractionAgent: Structured medication & dosage extraction",
      extractionAgentDesc: "Extracts normalized medicine name, strength, frequency, and administration route.",
      verificationAgent: "VerificationAgent: Source grounding & contradiction detection",
      verificationAgentDesc: "Flags Amlodipine 5mg vs 10mg conflict and calculates precision confidence scores.",
      translationAgent: "TranslationAgent: Medical-grade plain-language translation",
      translationAgentDesc: "Translates verified cards into English, Hindi (हिंदी), and Kannada (ಕನ್ನಡ).",
      accessAgent: "AccessAgent: Secure time-limited token & QR generation",
      accessAgentDesc: "Generates self-expiring zero-login clinician token valid for 15m / 1 hour."
    },
    verification: {
      title: "Fact Grounding & Uncertainty Verification",
      subtitle: "Every extracted fact is linked to its exact document line. Contradictions are isolated for clinical verification.",
      conflictDetectedTitle: "Conflicting Information Detected",
      conflictDetectedDesc: "Do not resolve automatically. Prescription 1 specifies Amlodipine 5mg OD, while Prescription 2 specifies Amlodipine 10mg OD. Verify with a clinician.",
      uncertaintyDetectedTitle: "Caregiver Uncertainty Flagged",
      uncertaintyDetectedDesc: "Voice note indicates: Morning intake unknown + Allergy to unspecified painkiller. Flagged for clinician intake.",
      medicineCardTitle: "Extracted Medications & Grounded Evidence",
      medicine: "Medicine",
      strength: "Strength",
      schedule: "Schedule",
      timing: "Timing / Route",
      source: "Source Reference",
      confidence: "AI Confidence",
      status: "Verification Status",
      confirmedBy: "Provenance Log",
      actions: "Actions",
      confirmFact: "Confirm Fact",
      confirmed: "Confirmed",
      editFact: "Edit",
      flagForClinician: "Flag for Clinician",
      viewOriginalSource: "View Source Document Snippet",
      generateEmergencyCard: "Generate Emergency Care Card",
      allFactsReviewed: "Review complete. Proceed to generate patient QR card.",
      whoConfirmedLabel: "Confirmed by",
      needsPatientConfirmation: "Needs patient / caregiver confirmation",
      uncertainNeedsClinician: "Uncertain — please verify with a healthcare professional",
      conflictingPrescription: "Conflicting dosage in followup prescription",
      confirmedByCaregiver: "Confirmed by Son (Rohan Sharma)",
      morningDoseUncertainty: "Morning intake uncertain (caregiver flagged)",
      painkillerAllergyUncertainty: "Unspecified painkiller allergy (NSAID risk)"
    },
    emergencyCard: {
      title: "Patient Emergency Care Card",
      badge: "Emergency Handoff Record",
      patientDetails: "Patient Information",
      ageGender: "Age / Gender",
      bloodGroup: "Blood Group",
      emergencyCall: "Call Emergency Contact",
      whatsappShare: "Share via WhatsApp",
      allergiesAlertTitle: "CRITICAL ALLERGY ALERT",
      allergiesSub: "Requires clinical review before prescribing analgesics/NSAIDs",
      verifiedMedicinesTitle: "Current Verified Medicines",
      morning: "Morning",
      afternoon: "Afternoon",
      evening: "Evening",
      bedtime: "Bedtime",
      sosAsNeeded: "SOS / As Needed",
      existingConditionsTitle: "Chronic Medical Conditions",
      sourceGroundingBadge: "100% Source-Grounded & Audited",
      qrInstructions: "Clinicians or paramedics can scan this QR code for instant zero-login handoff view.",
      temporaryLinkExpiresIn: "Temporary read-only link expires in:",
      openClinicianPortal: "Open Clinician View",
      printCard: "Print / Save PDF Emergency Card",
      copyLink: "Copy Clinician Link",
      linkCopied: "Link Copied to Clipboard!",
      highContrastMode: "High Contrast (Emergency/Night Mode)",
      normalMode: "Standard View",
      expiryOptions: "Token Expiration:",
      mins15: "15 Minutes",
      hour1: "1 Hour",
      hours24: "24 Hours"
    },
    clinician: {
      title: "Clinician Emergency Intake Portal",
      badge: "Zero-Login ER Handoff View",
      zeroLoginNotice: "No account required for treating doctor. Authenticated via patient-controlled temporary token.",
      triageSummary: "Concise Patient Triage Summary",
      highPriorityWarnings: "High-Priority Safety & Conflict Warnings",
      conflictCallout: "Prescription Conflict: Amlodipine 5mg (Prescription 1) vs 10mg (Prescription 2). Please verify patient's active dosage.",
      uncertaintyCallout: "Voice Note Flag: Caregiver reports allergic reaction to unspecified painkiller. Avoid NSAIDs until skin test/confirmation.",
      medicineTimeline: "Daily Medication Schedule & Administration Timeline",
      sourceAuditTrail: "Source Grounding & Confirmation Audit Trail",
      originalDocuments: "Original Source Prescriptions & Audio Notes",
      inspectDocument: "Inspect Original Letterhead & Highlighted Line",
      whoConfirmedWhat: "Confirmation Provenance (Who Confirmed Each Field)",
      clinicianActionTitle: "Clinical Intake & Verification",
      addClinicalNote: "Add Clinician Verification Note",
      notePlaceholder: "e.g. Dr. Verma reviewed: Verified Amlodipine 10mg is current dose. Paracetamol 650mg cleared; NSAIDs strictly avoided.",
      submitVerification: "Sign & Save Clinical Intake Note",
      verifiedByDoctor: "Clinically Verified by Attending Physician",
      doctorVerifiedBadge: "Physician Verified Intake",
      printIntakeSummary: "Print ER Intake Sheet",
      backToPatientView: "Back to Patient View",
      tokenValidUntil: "Token Valid Until"
    }
  },
  hi: {
    appName: "केयररिले (CareRelay)",
    tagline: "सत्यापित, बहुभाषी आपातकालीन स्वास्थ्य कार्ड",
    strongestDemoLine: "केयररिले चिकित्सीय तथ्यों का अनुमान नहीं लगाता। यह दिखाता है कि हर तथ्य कहाँ से आया, अनिश्चितता को उजागर करता है, और डॉक्टरों को स्पष्ट जानकारी देता है।",
    safetyDisclaimer: "WHO सुरक्षा अनुरूप: गैर-नैदानिक, रोगी-नियंत्रित, मूल दस्तावेज़ों पर आधारित और पारदर्शी।",
    clinicalVerificationNotice: "आपातकालीन उपयोग से पहले चिकित्सकीय सत्यापन आवश्यक है।",
    nav: {
      patientSetup: "1. रोगी विवरण",
      documentUpload: "2. पर्चा व आवाज़ अपलोड",
      verification: "3. सत्यापन व जांच",
      emergencyCard: "4. आपातकालीन कार्ड",
      clinicianView: "5. डॉक्टर पोर्टल",
      loadDemoScenario: "⚡ हैकथॉन डेमो लोड करें",
      resetDemo: "🔄 रीसेट करें"
    },
    patientSetup: {
      title: "रोगी और देखभालकर्ता सेटअप",
      subtitle: "रोगी का विवरण और पसंदीदा भाषा दर्ज करें। डेटा स्थानीय रूप से सुरक्षित रहता है।",
      name: "पूरा नाम",
      namePlaceholder: "जैसे: राजेश शर्मा",
      age: "उम्र",
      gender: "लिंग",
      genderMale: "पुरुष",
      genderFemale: "महिला",
      genderOther: "अन्य",
      bloodGroup: "रक्त समूह (Blood Group)",
      preferredLanguage: "पसंदीदा भाषा",
      emergencyContact: "आपातकालीन संपर्क",
      contactName: "संपर्क व्यक्ति का नाम",
      contactRelation: "संबंध",
      contactPhone: "फोन नंबर",
      knownAllergies: "ज्ञात एलर्जी (यदि कोई हो)",
      knownAllergiesPlaceholder: "जैसे: दर्द निवारक दवा से एलर्जी (दवा अनिश्चित), पेनिसिलिन",
      existingConditions: "मौजूदा बीमारियाँ / पुरानी स्थितियाँ",
      existingConditionsPlaceholder: "जैसे: उच्च रक्तचाप (Hypertension), टाइप 2 मधुमेह (Diabetes)",
      saveAndContinue: "सहेजें और आगे बढ़ें",
      demoNote: "हैकथॉन परीक्षण के लिए कृत्रिम (fictional) डेटा।",
      fillSampleData: "राजेश शर्मा का नमूना डेटा भरें (68 वर्ष, पुरुष)"
    },
    upload: {
      title: "पर्चे और आवाज़ अपलोड करें",
      subtitle: "पर्चे की तस्वीर, पीडीएफ या देखभालकर्ता का वॉयस नोट अपलोड करें। सिस्टम हर तथ्य का स्रोत दिखाएगा।",
      prescriptionsTab: "पर्चे की तस्वीरें (Prescriptions)",
      voiceTab: "देखभालकर्ता का वॉयस नोट",
      pdfTab: "पीडीएफ / डिस्चार्ज रिपोर्ट",
      textFallbackTab: "टेक्स्ट इनपुट (Fallback)",
      syntheticSamplesTitle: "3 पहले से लोड किए गए नमूना पर्चे (क्लिनिक परिदृश्य)",
      syntheticSamplesSubtitle: "कार्डियोलॉजी के 2 पर्चे (एम्लोडिपाइन की खुराक में अंतर) + 1 हड्डी रोग पर्चा।",
      clickToAnalyze: "एआई एजेंटों के साथ विश्लेषण करें",
      dragDrop: "पर्चे की तस्वीर या पीडीएफ यहाँ खींचें और छोड़ें",
      orBrowse: "या डिवाइस से फ़ाइल चुनें",
      recordVoiceNote: "वॉयस नोट रिकॉर्ड करें",
      recording: "आवाज़ रिकॉर्ड की जा रही है...",
      stopRecording: "रिकॉर्डिंग रोकें",
      playVoiceNote: "रिकॉर्ड की गई आवाज़ सुनें",
      voiceTranscript: "आवाज़ का रूपांतरण (Transcript)",
      sampleVoicePrompt: "डेमो वॉयस नोट परिदृश्य:",
      sampleVoiceText: '"मेरे पिताजी ये दवाएं लेते हैं, लेकिन मुझे पक्का नहीं पता कि उन्होंने आज सुबह कौन सी दवा ली। उन्हें किसी दर्द की दवा से एलर्जी है।"',
      usePresetVoiceNote: "डेमो वॉयस नोट का उपयोग करें",
      textFallbackPlaceholder: "यदि ओसीआर या आवाज़ उपलब्ध न हो तो यहाँ दवाएं टाइप करें...",
      analyzeWithAgents: "मल्टी-एजेंट निष्कर्षण और सत्यापन शुरू करें",
      analyzing: "एआई एजेंटों द्वारा विश्लेषण जारी है...",
      docsSelected: "दस्तावेज़ विश्लेषण के लिए तैयार"
    },
    agentSteps: {
      documentAgent: "DocumentAgent: पर्चे का टेक्स्ट व लाइन पहचान",
      documentAgentDesc: "डॉक्टर के पर्चे को बिना किसी झूठे अनुमान के सीधे पढ़ता है।",
      voiceAgent: "VoiceAgent: आवाज़ का पाठ व अनिश्चितता की पहचान",
      voiceAgentDesc: "देखभालकर्ता की आवाज़ से सुबह की खुराक और अज्ञात एलर्जी की पहचान करता है।",
      extractionAgent: "ExtractionAgent: दवाओं और खुराक का वर्गीकरण",
      extractionAgentDesc: "दवा का नाम, खुराक (mg), समय और आवृत्ति को व्यवस्थित करता है।",
      verificationAgent: "VerificationAgent: स्रोत सत्यापन और विरोधाभास पहचान",
      verificationAgentDesc: "एम्लोडिपाइन 5mg बनाम 10mg के अंतर को चेतावनी के रूप में चिह्नित करता है।",
      translationAgent: "TranslationAgent: चिकित्सकीय भाषा का अनुवाद",
      translationAgentDesc: "कार्ड को हिंदी, कन्नड़ और अंग्रेज़ी में अनुवादित करता है।",
      accessAgent: "AccessAgent: समय-सीमित सुरक्षित लिंक व QR कोड",
      accessAgentDesc: "डॉक्टर के लिए 15 मिनट / 1 घंटे का अस्थायी QR कोड बनाता है।"
    },
    verification: {
      title: "तथ्य सत्यापन और स्रोत मिलान",
      subtitle: "हर निकाली गई जानकारी उसके मूल पर्चे से जुड़ी है। किसी भी विरोधाभास को स्पष्ट रूप से दिखाया गया है।",
      conflictDetectedTitle: "⚠️ पर्चे में विरोधाभास पाया गया",
      conflictDetectedDesc: "स्वचालित रूप से हल न करें। पर्चा 1 में एम्लोडिपाइन 5mg लिखा है, जबकि पर्चा 2 में 10mg लिखा है। डॉक्टर से पुष्टि करवाएं।",
      uncertaintyDetectedTitle: "⚠️ देखभालकर्ता की अनिश्चितता",
      uncertaintyDetectedDesc: "वॉयस नोट: सुबह दवा ली या नहीं, यह अनिश्चित है + अज्ञात दर्द निवारक से एलर्जी।",
      medicineCardTitle: "निकाली गई दवाएं और स्रोत प्रमाण",
      medicine: "दवा का नाम",
      strength: "खुराक (Strength)",
      schedule: "लेने का समय (Schedule)",
      timing: "समय / निर्देश",
      source: "मूल स्रोत",
      confidence: "एआई सटीकता (Confidence)",
      status: "सत्यापन स्थिति",
      confirmedBy: "किसने पुष्टि की",
      actions: "कार्रवाई",
      confirmFact: "पुष्टि करें",
      confirmed: "सत्यापित",
      editFact: "संपादित करें",
      flagForClinician: "डॉक्टर के लिए छोड़ें",
      viewOriginalSource: "मूल पर्चा देखें",
      generateEmergencyCard: "आपातकालीन कार्ड बनाएं",
      allFactsReviewed: "समीक्षा पूरी हुई। आपातकालीन QR कार्ड बनाएं।",
      whoConfirmedLabel: "पुष्टिकर्ता:",
      needsPatientConfirmation: "रोगी / देखभालकर्ता की पुष्टि चाहिए",
      uncertainNeedsClinician: "अनिश्चित — कृपया डॉक्टर से पुष्टि करें",
      conflictingPrescription: "फॉलो-अप पर्चे में खुराक में अंतर",
      confirmedByCaregiver: "पुष्टिकर्ता: बेटा (रोहन शर्मा)",
      morningDoseUncertainty: "सुबह की खुराक अनिश्चित",
      painkillerAllergyUncertainty: "अज्ञात दर्द निवारक एलर्जी (NSAID जोखिम)"
    },
    emergencyCard: {
      title: "रोगी आपातकालीन स्वास्थ्य कार्ड",
      badge: "आपातकालीन मेडिकल रिकॉर्ड",
      patientDetails: "रोगी का विवरण",
      ageGender: "उम्र / लिंग",
      bloodGroup: "रक्त समूह",
      emergencyCall: "आपातकालीन संपर्क को कॉल करें",
      whatsappShare: "व्हाट्सएप पर साझा करें",
      allergiesAlertTitle: "अति महत्वपूर्ण: एलर्जी चेतावनी",
      allergiesSub: "दर्द निवारक / NSAID देने से पहले डॉक्टर द्वारा जांच आवश्यक",
      verifiedMedicinesTitle: "वर्तमान सत्यापित दवाएं",
      morning: "सुबह",
      afternoon: "दोपहर",
      evening: "शाम",
      bedtime: "रात (सोते समय)",
      sosAsNeeded: "जरूरत पड़ने पर (SOS)",
      existingConditionsTitle: "पुरानी बीमारियाँ",
      sourceGroundingBadge: "100% स्रोत आधारित व प्रमाणित",
      qrInstructions: "डॉक्टर या आपातकालीन कर्मी इस QR कोड को स्कैन करके बिना लॉगिन पूरी जानकारी देख सकते हैं।",
      temporaryLinkExpiresIn: "अस्थायी लिंक समाप्त होने का समय:",
      openClinicianPortal: "डॉक्टर पोर्टल खोलें",
      printCard: "कार्ड प्रिंट / पीडीएफ सेव करें",
      copyLink: "डॉक्टर का लिंक कॉपी करें",
      linkCopied: "लिंक कॉपी हो गया!",
      highContrastMode: "हाई-कंट्रास्ट (आपातकालीन मोड)",
      normalMode: "साधारण दृश्य",
      expiryOptions: "लिंक समाप्ति समय:",
      mins15: "15 मिनट",
      hour1: "1 घंटा",
      hours24: "24 घंटे"
    },
    clinician: {
      title: "चिकित्सक आपातकालीन पोर्टल (Clinician View)",
      badge: "बिना लॉगिन डॉक्टर दृश्य",
      zeroLoginNotice: "डॉक्टर के लिए किसी खाते की आवश्यकता नहीं। रोगी-नियंत्रित अस्थायी टोकन द्वारा सुरक्षित।",
      triageSummary: "रोगी का संक्षिप्त स्वास्थ्य सारांश",
      highPriorityWarnings: "उच्च प्राथमिकता वाली चेतावनियाँ और विरोधाभास",
      conflictCallout: "पर्चे में विरोधाभास: एम्लोडिपाइन 5mg (पर्चा 1) बनाम 10mg (पर्चा 2)। कृपया वास्तविक खुराक सत्यापित करें।",
      uncertaintyCallout: "वॉयस नोट चेतावनी: अज्ञात दर्द निवारक से एलर्जी। पुष्टि होने तक NSAID दवाओं से बचें।",
      medicineTimeline: "दवाओं की दैनिक समय सारिणी",
      sourceAuditTrail: "स्रोत प्रमाण और पुष्टिकरण ऑडिट लॉग",
      originalDocuments: "मूल पर्चे और वॉयस रिकॉर्डिंग",
      inspectDocument: "मूल पर्चा और संबंधित लाइन देखें",
      whoConfirmedWhat: "किसने किस जानकारी की पुष्टि की",
      clinicianActionTitle: "डॉक्टर द्वारा सत्यापन और नोट",
      addClinicalNote: "चिकित्सकीय सत्यापन नोट जोड़ें",
      notePlaceholder: "जैसे: डॉ. वर्मा ने जांच की: 10mg खुराक वर्तमान में चालू है। पैरासिटामोल सुरक्षित है; NSAIDs से बचें।",
      submitVerification: "सत्यापन नोट सहेजें",
      verifiedByDoctor: "डॉक्टर द्वारा सत्यापित",
      doctorVerifiedBadge: "चिकित्सक द्वारा प्रमाणित",
      printIntakeSummary: "ईआर सारांश प्रिंट करें",
      backToPatientView: "रोगी दृश्य पर वापस जाएं",
      tokenValidUntil: "टोकन की वैधता"
    }
  },
  kn: {
    appName: "ಕೇರ್‌ರಿಲೇ (CareRelay)",
    tagline: "ದೃಢೀಕೃತ, ಬಹುಭಾಷಾ ತುರ್ತು ಆರೋಗ್ಯ ಕಾರ್ಡ್",
    strongestDemoLine: "ಕೇರ್‌ರಿಲೇ ವೈದ್ಯಕೀಯ ಸತ್ಯಗಳನ್ನು ಊಹಿಸುವುದಿಲ್ಲ. ಇದು ಪ್ರತಿಯೊಂದು ಮಾಹಿತಿಯ ಮೂಲವನ್ನು ತೋರಿಸುತ್ತದೆ, ಅನಿಶ್ಚಿತತೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ ಮತ್ತು ವೈದ್ಯರಿಗೆ ಸ್ಪಷ್ಟ ಮಾಹಿತಿಯನ್ನು ನೀಡುತ್ತದೆ.",
    safetyDisclaimer: "WHO ಸುರಕ್ಷತಾ ಮಾನದಂಡ: ಚಿಕಿತ್ಸೆ ಸೂಚಿಸುವುದಿಲ್ಲ, ರೋಗಿ-ನಿಯಂತ್ರಿತ, ಮೂಲ ದಾಖಲೆಗಳ ಆಧಾರಿತ ಮತ್ತು ಪಾರದರ್ಶಕ.",
    clinicalVerificationNotice: "ತುರ್ತು ಬಳಕೆಗೆ ಮುನ್ನ ವೈದ್ಯಕೀಯ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ.",
    nav: {
      patientSetup: "1. ರೋಗಿಯ ವಿವರ",
      documentUpload: "2. ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಧ್ವನಿ ಅಪ್ಲೋಡ್",
      verification: "3. ಪರಿಶೀಲನೆ ಮತ್ತು ದೃಢೀಕರಣ",
      emergencyCard: "4. ತುರ್ತು ಕಾರ್ಡ್",
      clinicianView: "5. ವೈದ್ಯರ ವೀಕ್ಷಣೆ",
      loadDemoScenario: "⚡ ಡೆಮೊ ಸನ್ನಿವೇಶ ಲೋಡ್ ಮಾಡಿ",
      resetDemo: "🔄 ಮರುಹೊಂದಿಸಿ"
    },
    patientSetup: {
      title: "ರೋಗಿ ಮತ್ತು ಆರೈಕೆದಾರರ ವಿವರಗಳು",
      subtitle: "ರೋಗಿಯ ಮಾಹಿತಿ ಮತ್ತು ಆದ್ಯತೆಯ ಭಾಷೆಯನ್ನು ನಮೂದಿಸಿ. ಮಾಹಿತಿಯು ಸ್ಥಳೀಯವಾಗಿ ರಕ್ಷಿತವಾಗಿದೆ.",
      name: "ಪೂರ್ಣ ಹೆಸರು",
      namePlaceholder: "ಉದಾ: ರಾಜೇಶ್ ಶರ್ಮಾ",
      age: "ವಯಸ್ಸು",
      gender: "ಲಿಂಗ",
      genderMale: "ಪುರುಷ",
      genderFemale: "ಮಹಿಳೆ",
      genderOther: "ಇತರೆ",
      bloodGroup: "ರಕ್ತದ ಗುಂಪು (Blood Group)",
      preferredLanguage: "ಆದ್ಯತೆಯ ಭಾಷೆ",
      emergencyContact: "ತುರ್ತು ಸಂಪರ್ಕ ವ್ಯಕ್ತಿ",
      contactName: "ಸಂಪರ್ಕ ವ್ಯಕ್ತಿಯ ಹೆಸರು",
      contactRelation: "ಸಂಬಂಧ",
      contactPhone: "ದೂರವಾಣಿ ಸಂಖ್ಯೆ",
      knownAllergies: "ತಿಳಿದಿರುವ ಅಲರ್ಜಿಗಳು (ಇದ್ದರೆ)",
      knownAllergiesPlaceholder: "ಉದಾ: ನೋವು ನಿವಾರಕ ಮಾತ್ರೆ ಅಲರ್ಜಿ (ಹೆಸರು ಅನಿಶ್ಚಿತ), ಪೆನ್ಸಿಲಿನ್",
      existingConditions: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆಗಳು",
      existingConditionsPlaceholder: "ಉದಾ: ಅಧಿಕ ರಕ್ತದೊತ್ತಡ (Hypertension), ಟೈಪ್ 2 ಮಧುಮೇಹ (Diabetes)",
      saveAndContinue: "ಉಳಿಸಿ ಮತ್ತು ಮುಂದುವರಿಯಿರಿ",
      demoNote: "ಹ್ಯಾಕಥಾನ್ ಪರೀಕ್ಷೆಗೆ ಕಾಲ್ಪನಿಕ (fictional) ಡೇಟಾ.",
      fillSampleData: "ರಾಜೇಶ್ ಶರ್ಮಾ ಮಾದರಿ ಡೇಟಾ ಭರ್ತಿ ಮಾಡಿ (68 ವರ್ಷ, ಪುರುಷ)"
    },
    upload: {
      title: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಧ್ವನಿ ಮಾಹಿತಿ ಅಪ್ಲೋಡ್",
      subtitle: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಫೋಟೋಗಳು, ಪಿಡಿಎಫ್ ಅಥವಾ ಆರೈಕೆದಾರರ ಧ್ವನಿ ಸಂದೇಶವನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ.",
      prescriptionsTab: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಫೋಟೋಗಳು",
      voiceTab: "ಆರೈಕೆದಾರರ ಧ್ವನಿ ಸಂದೇಶ",
      pdfTab: "ಪಿಡಿಎಫ್ / ಡಿಸ್ಚಾರ್ಜ್ ಸಾರಾಂಶ",
      textFallbackTab: "ಪಠ್ಯ ನಮೂದು (Fallback)",
      syntheticSamplesTitle: "3 ಪೂರ್ವ-ಲೋಡ್ ಮಾಡಲಾದ ಮಾದರಿ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್‌ಗಳು",
      syntheticSamplesSubtitle: "ಆಮ್ಲೋಡಿಪೈನ್ ಡೋಸೇಜ್ ವ್ಯತ್ಯಾಸವಿರುವ 2 ಕಾರ್ಡಿಯಾಲಜಿ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್‌ಗಳು + 1 ಆರ್ಥೋಪೆಡಿಕ್ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್.",
      clickToAnalyze: "AI ಏಜೆಂಟ್‌ಗಳಿಂದ ವಿಶ್ಲೇಷಿಸಿ",
      dragDrop: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಫೋಟೋ ಅಥವಾ ಪಿಡಿಎಫ್ ಇಲ್ಲಿ ಎಳೆಯಿರಿ ಮತ್ತು ಬಿಡಿ",
      orBrowse: "ಅಥವಾ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ",
      recordVoiceNote: "ಧ್ವನಿ ಸಂದೇಶ ರೆಕಾರ್ಡ್ ಮಾಡಿ",
      recording: "ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ...",
      stopRecording: "ರೆಕಾರ್ಡಿಂಗ್ ನಿಲ್ಲಿಸಿ",
      playVoiceNote: "ರೆಕಾರ್ಡ್ ಆದ ಧ್ವನಿ ಕೇಳಿ",
      voiceTranscript: "ಧ್ವನಿ ಪ್ರತಿಲೇಖನ (Transcript)",
      sampleVoicePrompt: "ಡೆಮೊ ಧ್ವನಿ ಸನ್ನಿವೇಶ:",
      sampleVoiceText: '"ನನ್ನ ತಂದೆ ಈ ಔಷಧಿಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತಾರೆ, ಆದರೆ ಇಂದು ಬೆಳಗ್ಗೆ ಯಾವ ಔಷಧಿ ತೆಗೆದುಕೊಂಡಿದ್ದಾರೆ ಎಂದು ನನಗೆ ಖಚಿತವಿಲ್ಲ. ಅವರಿಗೆ ಯಾವುದೋ ನೋವು ನಿವಾರಕ ಮಾತ್ರೆ ಅಲರ್ಜಿ ಇದೆ."',
      usePresetVoiceNote: "ಡೆಮೊ ಧ್ವನಿ ಸಂದೇಶ ಬಳಸಿ",
      textFallbackPlaceholder: "OCR ಅಥವಾ ಧ್ವನಿ ಲಭ್ಯವಿಲ್ಲದಿದ್ದರೆ ಇಲ್ಲಿ ಔಷಧಿಯ ಹೆಸರುಗಳನ್ನು ನಮೂದಿಸಿ...",
      analyzeWithAgents: "AI ಏಜೆಂಟ್ ವಿಶ್ಲೇಷಣೆ ಪ್ರಾರಂಭಿಸಿ",
      analyzing: "AI ಏಜೆಂಟ್‌ಗಳು ವಿಶ್ಲೇಷಿಸುತ್ತಿದ್ದಾರೆ...",
      docsSelected: "ದಾಖಲೆಗಳು ವಿಶ್ಲೇಷಣೆಗೆ ಸಿದ್ಧವಾಗಿವೆ"
    },
    agentSteps: {
      documentAgent: "DocumentAgent: ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಪಠ್ಯ ಗುರುತಿಸುವಿಕೆ",
      documentAgentDesc: "ವೈದ್ಯರ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಸಾಲುಗಳನ್ನು ನಿಖರವಾಗಿ ಓದುತ್ತದೆ.",
      voiceAgent: "VoiceAgent: ಧ್ವನಿ ಪ್ರತಿಲೇಖನ ಮತ್ತು ಅನಿಶ್ಚಿತತೆಯ ಪತ್ತೆ",
      voiceAgentDesc: "ಆರೈಕೆದಾರರ ಧ್ವನಿಯಿಂದ ಮುಂಜಾನೆಯ ಡೋಸ್ ಮತ್ತು ಅಲರ್ಜಿ ಅನಿಶ್ಚಿತತೆ ಗುರುತಿಸುತ್ತದೆ.",
      extractionAgent: "ExtractionAgent: ಔಷಧಿ ಮತ್ತು ಡೋಸೇಜ್ ವಿಂಗಡಣೆ",
      extractionAgentDesc: "ಔಷಧಿಯ ಹೆಸರು, ಡೋಸ್ (mg), ಸಮಯ ಮತ್ತು ವಿಧಾನವನ್ನು ವಿಂಗಡಿಸುತ್ತದೆ.",
      verificationAgent: "VerificationAgent: ಮೂಲ ಪರಿಶೀಲನೆ ಮತ್ತು ವಿರೋಧಾಭಾಸ ಪತ್ತೆ",
      verificationAgentDesc: "ಆಮ್ಲೋಡಿಪೈನ್ 5mg ಮತ್ತು 10mg ನಡುವಿನ ವ್ಯತ್ಯಾಸವನ್ನು ಎಚ್ಚರಿಕೆಯಾಗಿ ಗುರುತಿಸುತ್ತದೆ.",
      translationAgent: "TranslationAgent: ವೈದ್ಯಕೀಯ ಭಾಷಾಂತರ",
      translationAgentDesc: "ಕಾರ್ಡ್ ಅನ್ನು ಕನ್ನಡ, ಹಿಂದಿ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಭಾಷೆಗೆ ಭಾಷಾಂತರಿಸುತ್ತದೆ.",
      accessAgent: "AccessAgent: ಸಮಯ-ಸೀಮಿತ ಸುರಕ್ಷಿತ ಲಿಂಕ್ ಮತ್ತು QR ಕೋಡ್",
      accessAgentDesc: "ವೈದ್ಯರಿಗಾಗಿ 15 ನಿಮಿಷ / 1 ಗಂಟೆಯ ತಾತ್ಕಾಲಿಕ QR ಕೋಡ್ ರಚಿಸುತ್ತದೆ."
    },
    verification: {
      title: "ಮಾಹಿತಿ ದೃಢೀಕರಣ ಮತ್ತು ಮೂಲ ಪರಿಶೀಲನೆ",
      subtitle: "ಪ್ರತಿಯೊಂದು ಮಾಹಿತಿಯು ಅದರ ಮೂಲ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಸಾಲಿಗೆ ಲಿಂಕ್ ಆಗಿದೆ. ಯಾವುದೇ ವಿರೋಧಾಭಾಸಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ತೋರಿಸಲಾಗಿದೆ.",
      conflictDetectedTitle: "⚠️ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್‌ಗಳಲ್ಲಿ ವಿರೋಧಾಭಾಸ ಕಂಡುಬಂದಿದೆ",
      conflictDetectedDesc: "ಸ್ವಯಂಚಾಲಿತವಾಗಿ ನಿರ್ಧರಿಸಬೇಡಿ. ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ 1 ರಲ್ಲಿ ಆಮ್ಲೋಡಿಪೈನ್ 5mg ಇದೆ, ಆದರೆ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ 2 ರಲ್ಲಿ 10mg ಇದೆ. ವೈದ್ಯರೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ.",
      uncertaintyDetectedTitle: "⚠️ ಆರೈಕೆದಾರರ ಅನಿಶ್ಚಿತತೆ",
      uncertaintyDetectedDesc: "ಧ್ವನಿ ಸಂದೇಶ: ಇಂದು ಬೆಳಗ್ಗೆ ಔಷಧಿ ತೆಗೆದುಕೊಂಡಿದ್ದಾರೋ ಇಲ್ಲವೋ ಅನಿಶ್ಚಿತ + ಅಜ್ಞಾತ ನೋವು ನಿವಾರಕ ಅಲರ್ಜಿ.",
      medicineCardTitle: "ಪಡೆಯಲಾದ ಔಷಧಿಗಳು ಮತ್ತು ಮೂಲ ಪುರಾವೆ",
      medicine: "ಔಷಧಿಯ ಹೆಸರು",
      strength: "ಡೋಸ್ (Strength)",
      schedule: "ತೆಗೆದುಕೊಳ್ಳುವ ಸಮಯ (Schedule)",
      timing: "ಸಮಯ / ಸೂಚನೆ",
      source: "ಮೂಲ ದಾಖಲೆ",
      confidence: "AI ನಿಖರತೆ (Confidence)",
      status: "ದೃಢೀಕರಣ ಸ್ಥಿತಿ",
      confirmedBy: "ದೃಢೀಕರಿಸಿದವರು",
      actions: "ಕ್ರಮಗಳು",
      confirmFact: "ದೃಢೀಕರಿಸಿ",
      confirmed: "ದೃಢೀಕೃತ",
      editFact: "ತಿದ್ದುಪಡಿ",
      flagForClinician: "ವೈದ್ಯರಿಗೆ ಸೂಚಿಸಿ",
      viewOriginalSource: "ಮೂಲ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ನೋಡಿ",
      generateEmergencyCard: "ತುರ್ತು ಕಾರ್ಡ್ ರಚಿಸಿ",
      allFactsReviewed: "ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಂಡಿದೆ. ತುರ್ತು QR ಕಾರ್ಡ್ ರಚಿಸಿ.",
      whoConfirmedLabel: "ದೃಢೀಕರಿಸಿದವರು:",
      needsPatientConfirmation: "ರೋಗಿ / ಆರೈಕೆದಾರರ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ",
      uncertainNeedsClinician: "ಅನಿಶ್ಚಿತ — ದಯವಿಟ್ಟು ವೈದ್ಯರೊಂದಿಗೆ ದೃಢೀಕರಿಸಿ",
      conflictingPrescription: "ಫಾಲೋ-ಅಪ್ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್‌ನಲ್ಲಿ ಡೋಸ್ ವ್ಯತ್ಯಾಸವಿದೆ",
      confirmedByCaregiver: "ದೃಢೀಕರಿಸಿದವರು: ಮಗ (ರೋಹನ್ ಶರ್ಮಾ)",
      morningDoseUncertainty: "ಬೆಳಗಿನ ಡೋಸ್ ಅನಿಶ್ಚಿತ (ಆರೈಕೆದಾರರು ತಿಳಿಸಿದ್ದಾರೆ)",
      painkillerAllergyUncertainty: "ಅಜ್ಞಾತ ನೋವು ನಿವಾರಕ ಅಲರ್ಜಿ (NSAID ಅಪಾಯ)"
    },
    emergencyCard: {
      title: "ರೋಗಿಯ ತುರ್ತು ಆರೈಕೆ ಕಾರ್ಡ್",
      badge: "ತುರ್ತು ವೈದ್ಯಕೀಯ ದಾಖಲೆ",
      patientDetails: "ರೋಗಿಯ ವಿವರಗಳು",
      ageGender: "ವಯಸ್ಸು / ಲಿಂಗ",
      bloodGroup: "ರಕ್ತದ ಗುಂಪು",
      emergencyCall: "ತುರ್ತು ಸಂಪರ್ಕಕ್ಕೆ ಕರೆ ಮಾಡಿ",
      whatsappShare: "ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ",
      allergiesAlertTitle: "ಅತ್ಯಂತ ಪ್ರಮುಖ ಅಲರ್ಜಿ ಎಚ್ಚರಿಕೆ",
      allergiesSub: "ನೋವು ನಿವಾರಕ / NSAID ನೀಡುವ ಮುನ್ನ ವೈದ್ಯಕೀಯ ತಪಾಸಣೆ ಅತ್ಯಗತ್ಯ",
      verifiedMedicinesTitle: "ಪ್ರಸ್ತುತ ದೃಢೀಕೃತ ಔಷಧಿಗಳು",
      morning: "ಬೆಳಗ್ಗೆ",
      afternoon: "ಮಧ್ಯಾಹ್ನ",
      evening: "ಸಂಜೆ",
      bedtime: "ರಾತ್ರಿ (ಮಲಗುವ ಮುನ್ನ)",
      sosAsNeeded: "ಅಗತ್ಯವಿದ್ದಾಗ (SOS)",
      existingConditionsTitle: "ದೀರ್ಘಕಾಲದ ಕಾಯಿಲೆಗಳು",
      sourceGroundingBadge: "100% ಮೂಲ ಆಧಾರಿತ ಮತ್ತು ಪರಿಶೀಲಿತ",
      qrInstructions: "ವೈದ್ಯರು ಅಥವಾ ತುರ್ತು ಸಿಬ್ಬಂದಿ ಲಾಗಿನ್ ಇಲ್ಲದೆ ತಕ್ಷಣ ಮಾಹಿತಿ ನೋಡಲು ಈ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬಹುದು.",
      temporaryLinkExpiresIn: "ತಾತ್ಕಾಲಿಕ ಲಿಂಕ್ ಅವಧಿ ಮುಕ್ತಾಯವಾಗಲು:",
      openClinicianPortal: "ವೈದ್ಯರ ಪೋರ್ಟಲ್ ತೆರೆಯಿರಿ",
      printCard: "ಕಾರ್ಡ್ ಪ್ರಿಂಟ್ / ಪಿಡಿಎಫ್ ಉಳಿಸಿ",
      copyLink: "ವೈದ್ಯರ ಲಿಂಕ್ ಕಾಪಿ ಮಾಡಿ",
      linkCopied: "ಲಿಂಕ್ ಕಾಪಿ ಆಗಿದೆ!",
      highContrastMode: "ಹೈ-ಕಾಂಟ್ರಾಸ್ಟ್ (ತುರ್ತು ಮೋಡ್)",
      normalMode: "ಸಾಮಾನ್ಯ ನೋಟ",
      expiryOptions: "ಲಿಂಕ್ ಅವಧಿ:",
      mins15: "15 ನಿಮಿಷಗಳು",
      hour1: "1 ಗಂಟೆ",
      hours24: "24 ಗಂಟೆಗಳು"
    },
    clinician: {
      title: "ವೈದ್ಯರ ತುರ್ತು ಪೋರ್ಟಲ್ (Clinician View)",
      badge: "ಲಾಗಿನ್-ಮುಕ್ತ ವೈದ್ಯರ ನೋಟ",
      zeroLoginNotice: "ಚಿಕಿತ್ಸೆ ನೀಡುವ ವೈದ್ಯರಿಗೆ ಯಾವುದೇ ಖಾತೆಯ ಅಗತ್ಯವಿಲ್ಲ. ರೋಗಿ-ನಿಯಂತ್ರಿತ ತಾತ್ಕಾಲಿಕ ಟೋಕನ್ ಮೂಲಕ ಸುರಕ್ಷಿತ.",
      triageSummary: "ರೋಗಿಯ ಸಂಕ್ಷಿಪ್ತ ಆರೋಗ್ಯ ಸಾರಾಂಶ",
      highPriorityWarnings: "ಹೆಚ್ಚಿನ ಆದ್ಯತೆಯ ಸುರಕ್ಷತೆ ಮತ್ತು ವಿರೋಧಾಭಾಸ ಎಚ್ಚರಿಕೆಗಳು",
      conflictCallout: "ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ವಿರೋಧಾಭಾಸ: ಆಮ್ಲೋಡಿಪೈನ್ 5mg (ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ 1) vs 10mg (ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ 2). ದಯವಿಟ್ಟು ಸಕ್ರಿಯ ಡೋಸ್ ಪರಿಶೀಲಿಸಿ.",
      uncertaintyCallout: "ಧ್ವನಿ ಸಂದೇಶ ಎಚ್ಚರಿಕೆ: ಅಜ್ಞಾತ ನೋವು ನಿವಾರಕ ಅಲರ್ಜಿ. ದೃಢೀಕರಣವಾಗುವವರೆಗೆ NSAID ಔಷಧಿಗಳನ್ನು ತಪ್ಪಿಸಿ.",
      medicineTimeline: "ದೈನಂದಿನ ಔಷಧಿ ವೇಳಾಪಟ್ಟಿ",
      sourceAuditTrail: "ಮೂಲ ಪುರಾವೆ ಮತ್ತು ದೃಢೀಕರಣ ಆಡಿಟ್ ಲಾಗ್",
      originalDocuments: "ಮೂಲ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್‌ಗಳು ಮತ್ತು ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್",
      inspectDocument: "ಮೂಲ ಪ್ರಿಸ್ಕ್ರಿಪ್ಷನ್ ಮತ್ತು ಸಾಲನ್ನು ಪರಿಶೀಲಿಸಿ",
      whoConfirmedWhat: "ಯಾರು ಯಾವ ಮಾಹಿತಿಯನ್ನು ದೃಢೀಕರಿಸಿದ್ದಾರೆ",
      clinicianActionTitle: "ವೈದ್ಯರ ದೃಢೀಕರಣ ಮತ್ತು ಟಿಪ್ಪಣಿ",
      addClinicalNote: "ವೈದ್ಯರ ಪರಿಶೀಲನಾ ಟಿಪ್ಪಣಿ ಸೇರಿಸಿ",
      notePlaceholder: "ಉದಾ: ಡಾ. ವರ್ಮಾ ಪರಿಶೀಲಿಸಿದ್ದಾರೆ: 10mg ಡೋಸ್ ಪ್ರಸ್ತುತ ಚಾಲ್ತಿಯಲ್ಲಿದೆ. ಪ್ಯಾರಸಿಟಮಾಲ್ ಸುರಕ್ಷಿತ; NSAIDs ತಪ್ಪಿಸಲಾಗಿದೆ.",
      submitVerification: "ಟಿಪ್ಪಣಿ ಉಳಿಸಿ",
      verifiedByDoctor: "ವೈದ್ಯರಿಂದ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟಿದೆ",
      doctorVerifiedBadge: "ವೈದ್ಯಕೀಯವಾಗಿ ದೃಢೀಕೃತ",
      printIntakeSummary: "ER ಸಾರಾಂಶ ಪ್ರಿಂಟ್ ಮಾಡಿ",
      backToPatientView: "ರೋಗಿಯ ನೋಟಕ್ಕೆ ಹಿಂತಿರುಗಿ",
      tokenValidUntil: "ಟೋಕನ್ ಮಾನ್ಯತೆ ಸಮಯ"
    }
  }
};
