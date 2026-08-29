import { 
  PatientProfile, 
  UploadedDocument, 
  ExtractedMedication, 
  ConflictAlert, 
  AllergyEntry, 
  VoiceNoteData 
} from '../types';

export const SYNTHETIC_PATIENT: PatientProfile = {
  id: "patient_rajesh_sharma_001",
  name: "Rajesh Sharma",
  age: 68,
  gender: "Male",
  bloodGroup: "B+",
  preferredLanguage: "en",
  emergencyContact: {
    name: "Rohan Sharma",
    relation: "Son (Primary Caregiver)",
    phone: "+91 98765 43210"
  },
  knownAllergies: [
    "Painkiller Allergy (Unspecified NSAID/Analgesic reaction - rash and facial swelling reported)"
  ],
  existingConditions: [
    "Hypertension (5 years, on dual therapy)",
    "Type 2 Diabetes Mellitus (8 years)",
    "Bilateral Knee Osteoarthritis (Grade II)"
  ],
  createdAt: "2026-08-20T10:30:00Z"
};

export const SYNTHETIC_DOCUMENTS: UploadedDocument[] = [
  {
    id: "doc_rx_01",
    category: "prescription",
    name: "Apollo Cardiology Initial Rx (Dr. Arvind Rao)",
    doctorName: "Dr. Arvind Rao, MD, DM",
    clinicName: "Apollo Heart & Vascular Center",
    date: "12-May-2026",
    previewUrl: "", // Will be filled dynamically by canvas generator
    fileType: "image/png",
    sizeBytes: 342000,
    uploadedAt: "2026-08-29T10:00:00Z",
    rawText: `APOLLO HEART & VASCULAR CENTER - 100 Ft Rd, Indiranagar, Bengaluru
Dr. Arvind Rao, MD, DM (Cardiology) - KMC Reg. No: 48291
Date: 12-May-2026 | Patient: Rajesh Sharma (68Y / Male)
℞
1. Tab. Amlodipine 5 mg - 1-0-0 (Morning after food) x 3 months
2. Tab. Telmisartan 40 mg - 1-0-0 (Morning with water) x 3 months
3. Tab. Metformin 500 mg - 1-0-1 (Twice daily with meals) x 3 months
4. Lifestyle: Low sodium diet, 30 min brisk walk daily`,
    boundingBoxes: [
      { x: 45, y: 350, width: 750, height: 60, label: "Amlodipine 5mg", text: "1. Tab. Amlodipine 5 mg - 1-0-0 (Morning after food) x 3 months" },
      { x: 45, y: 430, width: 750, height: 60, label: "Telmisartan 40mg", text: "2. Tab. Telmisartan 40 mg - 1-0-0 (Morning with water) x 3 months" },
      { x: 45, y: 510, width: 750, height: 60, label: "Metformin 500mg", text: "3. Tab. Metformin 500 mg - 1-0-1 (Twice daily with meals) x 3 months" }
    ],
    isSynthetic: true
  },
  {
    id: "doc_rx_02",
    category: "prescription",
    name: "Apollo Cardiology Follow-up Rx (Dr. Arvind Rao)",
    doctorName: "Dr. Arvind Rao, MD, DM",
    clinicName: "Apollo Heart & Vascular Center",
    date: "20-Aug-2026",
    previewUrl: "",
    fileType: "image/png",
    sizeBytes: 365000,
    uploadedAt: "2026-08-29T10:00:00Z",
    rawText: `APOLLO HEART & VASCULAR CENTER - 100 Ft Rd, Indiranagar, Bengaluru
Dr. Arvind Rao, MD, DM (Cardiology) - KMC Reg. No: 48291
Date: 20-Aug-2026 | Patient: Rajesh Sharma (68Y / Male) | BP: 148/92 mmHg
℞
1. Tab. Amlodipine 10 mg (Dose stepped up from 5mg) - 1-0-0 (Morning) x 3 months
2. Tab. Telmisartan 40 mg - 1-0-0 (Morning) x 3 months
3. Tab. Metformin 500 mg - 1-0-1 (BD with food) x 3 months
4. Tab. Atorvastatin 20 mg - 0-0-1 (Night at bedtime) x 3 months`,
    boundingBoxes: [
      { x: 45, y: 350, width: 750, height: 60, label: "Amlodipine 10mg (Dose Conflict)", text: "1. Tab. Amlodipine 10 mg (Dose stepped up from 5mg) - 1-0-0 (Morning)" },
      { x: 45, y: 430, width: 750, height: 60, label: "Telmisartan 40mg", text: "2. Tab. Telmisartan 40 mg - 1-0-0 (Morning)" },
      { x: 45, y: 510, width: 750, height: 60, label: "Metformin 500mg", text: "3. Tab. Metformin 500 mg - 1-0-1 (BD with food)" },
      { x: 45, y: 590, width: 750, height: 60, label: "Atorvastatin 20mg", text: "4. Tab. Atorvastatin 20 mg - 0-0-1 (Night at bedtime)" }
    ],
    isSynthetic: true
  },
  {
    id: "doc_rx_03",
    category: "prescription",
    name: "Apex Orthopedics Joint Consult (Dr. Priya Nair)",
    doctorName: "Dr. Priya Nair, MS Ortho",
    clinicName: "Apex Orthopedic & Joint Care Clinic",
    date: "15-Aug-2026",
    previewUrl: "",
    fileType: "image/png",
    sizeBytes: 318000,
    uploadedAt: "2026-08-29T10:00:00Z",
    rawText: `APEX ORTHOPEDIC & JOINT CARE CLINIC - Koramangala, Bengaluru
Dr. Priya Nair, MS (Ortho), DNB - KMC Reg. No: 59218
Date: 15-Aug-2026 | Patient: Rajesh Sharma (68Y / Male)
℞
1. Tab. Paracetamol 650 mg (Dolo/Calpol) - 1 Tab SOS (Max 2/day if pain) x 7 days
2. Tab. Calcium 500mg + Vit D3 250IU - 0-1-0 (Afternoon after lunch) x 1 month
3. Topical Gel: Diclofenac/Linseed oil - Apply locally on knees BD x 15 days
4. ⚠️ ALLERGY NOTE: Patient reports swelling/itching with painkillers. STRICTLY AVOID oral NSAIDs (Ibuprofen / Naproxen / Aceclofenac)`,
    boundingBoxes: [
      { x: 45, y: 350, width: 750, height: 60, label: "Paracetamol 650mg SOS", text: "1. Tab. Paracetamol 650 mg (Dolo/Calpol) - 1 Tab SOS" },
      { x: 45, y: 430, width: 750, height: 60, label: "Calcium + Vit D3", text: "2. Tab. Calcium 500mg + Vit D3 250IU - 0-1-0 (Afternoon)" },
      { x: 45, y: 590, width: 750, height: 70, label: "Painkiller Allergy Warning", text: "4. ALLERGY NOTE: Patient reports swelling/itching with painkillers. STRICTLY AVOID oral NSAIDs" }
    ],
    isSynthetic: true
  }
];

export const SYNTHETIC_VOICE_NOTE: VoiceNoteData = {
  id: "voice_note_001",
  durationSeconds: 12,
  transcript: "My father takes these medicines, but I am not sure which one he took this morning. He is allergic to some painkiller.",
  detectedLanguage: "English (Indian accent detected)",
  extractedAmbiguities: [
    "Morning intake status uncertain: Caregiver cannot verify if today's morning medicines (Amlodipine / Telmisartan) were consumed.",
    "Unspecified painkiller allergy: Generic mention of 'some painkiller' matches NSAID contraindication in Dr. Priya Nair's prescription."
  ],
  timestamp: "2026-08-29T10:02:15Z"
};

export const INITIAL_EXTRACTED_MEDICATIONS: ExtractedMedication[] = [
  {
    id: "med_amlodipine_01",
    medicine: "Amlodipine",
    genericName: "Amlodipine Besylate (Calcium Channel Blocker)",
    strength: "5 mg vs 10 mg (CONFLICT DETECTED)",
    schedule: "Once daily (Morning, after food)",
    timing: {
      morning: true,
      afternoon: false,
      evening: false,
      night: false,
      sos: false,
      instructions: "Morning with water after breakfast"
    },
    source: "Prescription 1, Line 1 & Prescription 2, Line 1",
    sourceDocId: "doc_rx_02",
    sourceDocName: "Apollo Cardiology Follow-up Rx (20-Aug-2026)",
    sourceSnippet: "Prescription 1 (12-May-2026): 'Tab. Amlodipine 5 mg - 1-0-0'\nPrescription 2 (20-Aug-2026): 'Tab. Amlodipine 10 mg (Dose stepped up from 5mg) - 1-0-0'",
    confidence: 0.96,
    status: "conflict_flagged",
    conflictWith: {
      docId: "doc_rx_01",
      docName: "Apollo Cardiology Initial Rx (12-May-2026)",
      conflictingDetail: "Initial Rx specified 5mg; Followup Rx specified 10mg",
      reason: "Recent followup stepped up dose from 5mg to 10mg. Clinical intake must verify which tablet patient has at home."
    },
    requiresProfessionalVerification: true,
    clinicalNotes: "Dose escalation noted on 20-Aug-2026. Verify current blister pack."
  },
  {
    id: "med_telmisartan_01",
    medicine: "Telmisartan",
    genericName: "Telmisartan (Angiotensin II Receptor Blocker)",
    strength: "40 mg",
    schedule: "Once daily (Morning)",
    timing: {
      morning: true,
      afternoon: false,
      evening: false,
      night: false,
      sos: false,
      instructions: "Take once daily in the morning"
    },
    source: "Prescription 2, Line 2",
    sourceDocId: "doc_rx_02",
    sourceDocName: "Apollo Cardiology Follow-up Rx (20-Aug-2026)",
    sourceSnippet: "2. Tab. Telmisartan 40 mg - 1-0-0 (Morning with water) x 3 months",
    confidence: 0.95,
    status: "needs_confirmation",
    requiresProfessionalVerification: false
  },
  {
    id: "med_metformin_01",
    medicine: "Metformin",
    genericName: "Metformin Hydrochloride (Biguanide Antidiabetic)",
    strength: "500 mg",
    schedule: "Twice daily (BD - Morning & Night with meals)",
    timing: {
      morning: true,
      afternoon: false,
      evening: false,
      night: true,
      sos: false,
      instructions: "Take with breakfast and dinner to prevent GI upset"
    },
    source: "Prescription 2, Line 3",
    sourceDocId: "doc_rx_02",
    sourceDocName: "Apollo Cardiology Follow-up Rx (20-Aug-2026)",
    sourceSnippet: "3. Tab. Metformin 500 mg - 1-0-1 (BD with food) x 3 months",
    confidence: 0.94,
    status: "needs_confirmation",
    requiresProfessionalVerification: false
  },
  {
    id: "med_atorvastatin_01",
    medicine: "Atorvastatin",
    genericName: "Atorvastatin (HMG-CoA Reductase Inhibitor / Statin)",
    strength: "20 mg",
    schedule: "Once daily (Bedtime / Night)",
    timing: {
      morning: false,
      afternoon: false,
      evening: false,
      night: true,
      sos: false,
      instructions: "Take 1 tablet at night before sleeping"
    },
    source: "Prescription 2, Line 4",
    sourceDocId: "doc_rx_02",
    sourceDocName: "Apollo Cardiology Follow-up Rx (20-Aug-2026)",
    sourceSnippet: "4. Tab. Atorvastatin 20 mg - 0-0-1 (Night at bedtime) x 3 months",
    confidence: 0.93,
    status: "needs_confirmation",
    requiresProfessionalVerification: false
  },
  {
    id: "med_paracetamol_01",
    medicine: "Paracetamol (Dolo / Calpol)",
    genericName: "Acetaminophen",
    strength: "650 mg",
    schedule: "SOS (As needed for severe joint pain, Max 2 tabs/day)",
    timing: {
      morning: false,
      afternoon: false,
      evening: false,
      night: false,
      sos: true,
      instructions: "Only for acute knee pain. Do NOT exceed 2g/day."
    },
    source: "Prescription 3, Line 1",
    sourceDocId: "doc_rx_03",
    sourceDocName: "Apex Orthopedics Joint Consult (15-Aug-2026)",
    sourceSnippet: "1. Tab. Paracetamol 650 mg (Dolo/Calpol) - 1 Tab SOS (Max 2/day if pain)",
    confidence: 0.92,
    status: "needs_confirmation",
    requiresProfessionalVerification: false
  },
  {
    id: "med_calcium_d3_01",
    medicine: "Calcium + Vitamin D3",
    genericName: "Calcium Carbonate 500mg + Cholecalciferol 250IU",
    strength: "500 mg + 250 IU",
    schedule: "Once daily (Afternoon after lunch)",
    timing: {
      morning: false,
      afternoon: true,
      evening: false,
      night: false,
      sos: false,
      instructions: "Take with food in the afternoon"
    },
    source: "Prescription 3, Line 2",
    sourceDocId: "doc_rx_03",
    sourceDocName: "Apex Orthopedics Joint Consult (15-Aug-2026)",
    sourceSnippet: "2. Tab. Calcium 500mg + Vit D3 250IU - 0-1-0 (Afternoon after lunch)",
    confidence: 0.91,
    status: "needs_confirmation",
    requiresProfessionalVerification: false
  }
];

export const SYNTHETIC_CONFLICTS: ConflictAlert[] = [
  {
    id: "conflict_001",
    type: "dosage_conflict",
    title: "Conflicting Dosage Detected: Amlodipine 5mg vs 10mg",
    description: "Prescription 1 (12-May-2026) specifies Amlodipine 5mg OD, while Prescription 2 (20-Aug-2026) specifies Amlodipine 10mg OD. Do not resolve automatically. Verify with a clinician.",
    severity: "high",
    involvedItems: ["Amlodipine 5mg", "Amlodipine 10mg"],
    sourceDocs: ["Apollo Cardiology Initial Rx (12-May-2026)", "Apollo Cardiology Follow-up Rx (20-Aug-2026)"],
    recommendedAction: "Check patient's current physical pill strip or ask doctor before administering.",
    resolved: false
  },
  {
    id: "conflict_002",
    type: "intake_uncertainty",
    title: "Morning Medication Intake Uncertain",
    description: "Caregiver voice note reports: 'I am not sure which one he took this morning.' Patient may or may not have received morning Amlodipine, Telmisartan, or Metformin today.",
    severity: "high",
    involvedItems: ["Amlodipine", "Telmisartan", "Metformin"],
    sourceDocs: ["Caregiver Voice Note (0:04)"],
    recommendedAction: "Measure immediate blood pressure & blood glucose prior to redosing morning medications.",
    resolved: false
  },
  {
    id: "conflict_003",
    type: "allergy_risk",
    title: "Unspecified Painkiller Allergy Risk (NSAIDs Contraindicated)",
    description: "Caregiver stated 'allergic to some painkiller', and Dr. Priya Nair's prescription explicitly notes: 'Patient reports swelling/itching with painkillers — strictly avoid oral NSAIDs (Ibuprofen / Naproxen / Aceclofenac)'.",
    severity: "high",
    involvedItems: ["NSAIDs", "Ibuprofen", "Diclofenac", "Aceclofenac", "Naproxen"],
    sourceDocs: ["Caregiver Voice Note (0:08)", "Apex Orthopedics Rx, Line 4"],
    recommendedAction: "Do NOT administer NSAID analgesics in emergency room without allergist review. Use Paracetamol with caution if cleared.",
    resolved: false
  }
];

export const SYNTHETIC_ALLERGIES: AllergyEntry[] = [
  {
    id: "allergy_001",
    allergen: "Oral NSAIDs / Painkillers (Ibuprofen, Diclofenac, Naproxen, Aceclofenac)",
    severity: "high",
    source: "Prescription 3 (Dr. Priya Nair) & Caregiver Voice Note",
    sourceSnippet: "Rx 3: 'STRICTLY AVOID oral NSAIDs - swelling/itching with painkillers.' Voice: 'He is allergic to some painkiller.'",
    confidence: 0.98,
    status: "uncertain",
    requiresProfessionalVerification: true
  }
];
