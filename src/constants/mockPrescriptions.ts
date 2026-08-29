import { UploadedDocument } from '../types';

export function generatePrescriptionDataUrls(): Record<string, string> {
  const canvas1 = createPrescriptionCanvas({
    clinicName: "APOLLO HEART & VASCULAR CENTER",
    clinicAddress: "100 Ft Road, Indiranagar, Bengaluru - 560038 | Tel: 080-25219900",
    doctorName: "Dr. Arvind Rao, MD, DM (Cardiology)",
    regNo: "KMC Reg. No: 48291 | Consultant Interventional Cardiologist",
    date: "12-May-2026",
    patientName: "Mr. Rajesh Sharma",
    patientMeta: "68 Y / Male | BP: 154/96 mmHg | Pulse: 78 bpm | Wt: 74 kg",
    rxItems: [
      { num: "1.", text: "Tab. Amlodipine 5 mg", dose: "1 - 0 - 0 (Morning after food)", dur: "3 months" },
      { num: "2.", text: "Tab. Telmisartan 40 mg", dose: "1 - 0 - 0 (Morning with water)", dur: "3 months" },
      { num: "3.", text: "Tab. Metformin 500 mg", dose: "1 - 0 - 1 (Twice daily with meals)", dur: "3 months" },
      { num: "4.", text: "Lifestyle: Low sodium diet, 30 min brisk walk daily", dose: "", dur: "" }
    ],
    doctorStamp: "Dr. Arvind Rao, MD DM\nApollo Heart Center\nReg #48291",
    signatureUrlText: "A. Rao",
    watermark: "INITIAL CARDIOLOGY CONSULT"
  });

  const canvas2 = createPrescriptionCanvas({
    clinicName: "APOLLO HEART & VASCULAR CENTER",
    clinicAddress: "100 Ft Road, Indiranagar, Bengaluru - 560038 | Tel: 080-25219900",
    doctorName: "Dr. Arvind Rao, MD, DM (Cardiology)",
    regNo: "KMC Reg. No: 48291 | Consultant Interventional Cardiologist",
    date: "20-Aug-2026",
    patientName: "Mr. Rajesh Sharma",
    patientMeta: "68 Y / Male | BP: 148/92 mmHg | HbA1c: 6.9% | Follow-up Visit",
    rxItems: [
      { num: "1.", text: "Tab. Amlodipine 10 mg (Dose stepped up from 5mg)", dose: "1 - 0 - 0 (Morning)", dur: "3 months" },
      { num: "2.", text: "Tab. Telmisartan 40 mg", dose: "1 - 0 - 0 (Morning)", dur: "3 months" },
      { num: "3.", text: "Tab. Metformin 500 mg", dose: "1 - 0 - 1 (BD with food)", dur: "3 months" },
      { num: "4.", text: "Tab. Atorvastatin 20 mg", dose: "0 - 0 - 1 (Night at bedtime)", dur: "3 months" }
    ],
    doctorStamp: "Dr. Arvind Rao, MD DM\nApollo Heart Center\nReg #48291",
    signatureUrlText: "A. Rao",
    watermark: "FOLLOW-UP CARDIOLOGY"
  });

  const canvas3 = createPrescriptionCanvas({
    clinicName: "APEX ORTHOPEDIC & JOINT CARE CLINIC",
    clinicAddress: "80 Feet Rd, 4th Block Koramangala, Bengaluru - 560034 | Tel: 080-41128833",
    doctorName: "Dr. Priya Nair, MS (Ortho), DNB, FJR (Germany)",
    regNo: "KMC Reg. No: 59218 | Consultant Orthopedic & Joint Surgeon",
    date: "15-Aug-2026",
    patientName: "Mr. Rajesh Sharma",
    patientMeta: "68 Y / Male | Bilateral Knee Osteoarthritis (Grade II)",
    rxItems: [
      { num: "1.", text: "Tab. Paracetamol 650 mg (Dolo/Calpol)", dose: "1 Tab SOS (Max 2/day if pain)", dur: "7 days" },
      { num: "2.", text: "Tab. Calcium 500mg + Vit D3 250IU", dose: "0 - 1 - 0 (Afternoon after lunch)", dur: "1 month" },
      { num: "3.", text: "Topical Gel: Diclofenac/Linseed oil", dose: "Apply locally on knees BD", dur: "15 days" },
      { num: "4.", text: "⚠️ ALLERGY NOTE: Patient reports swelling/itching with painkillers.", dose: "STRICTLY AVOID oral NSAIDs (Ibuprofen / Naproxen / Aceclofenac)", dur: "" }
    ],
    doctorStamp: "Dr. Priya Nair, MS Ortho\nApex Joint Clinic\nReg #59218",
    signatureUrlText: "P. Nair",
    watermark: "ORTHOPEDIC CONSULT"
  });

  return {
    doc1: canvas1,
    doc2: canvas2,
    doc3: canvas3
  };
}

interface CanvasConfig {
  clinicName: string;
  clinicAddress: string;
  doctorName: string;
  regNo: string;
  date: string;
  patientName: string;
  patientMeta: string;
  rxItems: { num: string; text: string; dose: string; dur: string }[];
  doctorStamp: string;
  signatureUrlText: string;
  watermark: string;
}

function createPrescriptionCanvas(cfg: CanvasConfig): string {
  if (typeof document === 'undefined') return '';
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  canvas.height = 1200;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Background - high quality medical paper tint
  ctx.fillStyle = '#faf9f5';
  ctx.fillRect(0, 0, 900, 1200);

  // Subtle border
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 4;
  ctx.strokeRect(20, 20, 860, 1160);

  // Header band
  ctx.fillStyle = '#0284c7';
  ctx.fillRect(20, 20, 860, 110);

  // Clinic Name & Logo symbol
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 24px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cfg.clinicName, 90, 60);

  ctx.font = '13px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#e0f2fe';
  ctx.fillText(cfg.clinicAddress, 90, 85);

  // Medical Cross Icon
  ctx.fillStyle = '#38bdf8';
  ctx.beginPath();
  ctx.arc(55, 65, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(50, 52, 10, 26);
  ctx.fillRect(42, 60, 26, 10);

  // Doctor Details
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 18px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cfg.doctorName, 40, 165);

  ctx.fillStyle = '#64748b';
  ctx.font = '13px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cfg.regNo, 40, 188);

  // Date
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 14px "JetBrains Mono", monospace';
  ctx.fillText(`Date: ${cfg.date}`, 720, 165);

  // Divider line
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(40, 205);
  ctx.lineTo(860, 205);
  ctx.stroke();

  // Patient Box
  ctx.fillStyle = '#f1f5f9';
  ctx.fillRect(40, 220, 820, 65);
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 1;
  ctx.strokeRect(40, 220, 820, 65);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(`Patient: ${cfg.patientName}`, 55, 248);

  ctx.fillStyle = '#475569';
  ctx.font = '14px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(cfg.patientMeta, 55, 270);

  // Watermark
  ctx.save();
  ctx.translate(450, 600);
  ctx.rotate(-Math.PI / 6);
  ctx.font = 'bold 44px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = 'rgba(148, 163, 184, 0.12)';
  ctx.textAlign = 'center';
  ctx.fillText(cfg.watermark, 0, 0);
  ctx.restore();

  // Rx Symbol
  ctx.fillStyle = '#0284c7';
  ctx.font = 'bold 42px "Times New Roman", serif';
  ctx.fillText('℞', 45, 340);

  // Rx Items
  let y = 380;
  cfg.rxItems.forEach((item, index) => {
    // Highlight background for alternating lines
    if (index % 2 === 0) {
      ctx.fillStyle = 'rgba(241, 245, 249, 0.5)';
      ctx.fillRect(40, y - 24, 820, 70);
    }

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 16px "JetBrains Mono", monospace';
    ctx.fillText(`${item.num} ${item.text}`, 50, y);

    if (item.dose) {
      ctx.fillStyle = '#0369a1';
      ctx.font = '15px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Dosage: ${item.dose}`, 75, y + 24);
    }
    if (item.dur) {
      ctx.fillStyle = '#64748b';
      ctx.font = '13px "Plus Jakarta Sans", sans-serif';
      ctx.fillText(`Duration: ${item.dur}`, 650, y + 24);
    }

    y += 80;
  });

  // Footer area - Stamp & Doctor Signature
  ctx.strokeStyle = '#e2e8f0';
  ctx.beginPath();
  ctx.moveTo(40, 960);
  ctx.lineTo(860, 960);
  ctx.stroke();

  // Rubber stamp (oval / box)
  ctx.save();
  ctx.translate(140, 1050);
  ctx.rotate(-0.06);
  ctx.strokeStyle = '#2563eb';
  ctx.lineWidth = 2.5;
  ctx.strokeRect(-90, -40, 180, 80);
  ctx.fillStyle = '#2563eb';
  ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  const stampLines = cfg.doctorStamp.split('\n');
  stampLines.forEach((line, i) => {
    ctx.fillText(line, 0, -18 + i * 20);
  });
  ctx.restore();

  // Signature
  ctx.fillStyle = '#1e293b';
  ctx.font = 'italic bold 26px "Brush Script MT", "Caveat", cursive, sans-serif';
  ctx.fillText(cfg.signatureUrlText, 700, 1050);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(660, 1065);
  ctx.lineTo(800, 1065);
  ctx.stroke();
  ctx.font = '12px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#64748b';
  ctx.fillText("Doctor's Signature", 680, 1085);

  return canvas.toDataURL('image/png');
}
