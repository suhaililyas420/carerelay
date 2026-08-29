import React, { useState } from 'react';
import { PatientProfile, Language } from '../types';
import { translations } from '../constants/translations';
import { SYNTHETIC_PATIENT } from '../constants/syntheticData';
import { 
  User, 
  HeartHandshake, 
  ShieldAlert, 
  Sparkles, 
  ArrowRight, 
  Phone, 
  AlertOctagon, 
  Activity,
  CheckCircle2
} from 'lucide-react';

interface Props {
  patient: PatientProfile;
  lang: Language;
  onSave: (patient: PatientProfile) => void;
  onNext: () => void;
}

export const PatientSetup: React.FC<Props> = ({ patient, lang, onSave, onNext }) => {
  const t = translations[lang];

  const [formData, setFormData] = useState<PatientProfile>(patient);
  const [allergiesText, setAllergiesText] = useState(patient.knownAllergies.join(', '));
  const [conditionsText, setConditionsText] = useState(patient.existingConditions.join(', '));
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleChange = (field: keyof PatientProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleContactChange = (field: 'name' | 'relation' | 'phone', value: string) => {
    setFormData(prev => ({
      ...prev,
      emergencyContact: {
        ...prev.emergencyContact,
        [field]: value
      }
    }));
  };

  const handleFillSample = () => {
    setFormData(SYNTHETIC_PATIENT);
    setAllergiesText(SYNTHETIC_PATIENT.knownAllergies.join(', '));
    setConditionsText(SYNTHETIC_PATIENT.existingConditions.join(', '));
    onSave(SYNTHETIC_PATIENT);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updated: PatientProfile = {
      ...formData,
      knownAllergies: allergiesText.split(',').map(s => s.trim()).filter(Boolean),
      existingConditions: conditionsText.split(',').map(s => s.trim()).filter(Boolean)
    };
    onSave(updated);
    onNext();
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      
      {/* Screen Title & Description */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <User className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
                {t.patientSetup.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-0.5">
                {t.patientSetup.subtitle}
              </p>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleFillSample}
          className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-300 dark:border-amber-700 text-amber-900 dark:text-amber-200 text-xs font-bold flex items-center gap-2 hover:bg-amber-100 transition-all shadow-xs"
        >
          <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <span>{t.patientSetup.fillSampleData}</span>
        </button>
      </div>

      {/* WHO / Regulatory Safety Notice */}
      <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-950 dark:text-sky-200 text-xs flex items-start gap-3 mb-6">
        <ShieldAlert className="w-5 h-5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <p className="font-bold">{t.safetyDisclaimer}</p>
          <p className="opacity-90 mt-0.5">{t.patientSetup.demoNote}</p>
        </div>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Section 1: Demographics */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
            <Activity className="w-4 h-4 text-sky-500" />
            <span>1. Patient Demographics</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.name} *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder={t.patientSetup.namePlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.age} *
              </label>
              <input
                type="number"
                value={formData.age}
                onChange={(e) => handleChange('age', parseInt(e.target.value) || 0)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                required
                min={1}
                max={120}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.gender}
              </label>
              <select
                value={formData.gender}
                onChange={(e) => handleChange('gender', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="Male">{t.patientSetup.genderMale}</option>
                <option value="Female">{t.patientSetup.genderFemale}</option>
                <option value="Other">{t.patientSetup.genderOther}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.bloodGroup}
              </label>
              <input
                type="text"
                value={formData.bloodGroup}
                onChange={(e) => handleChange('bloodGroup', e.target.value)}
                placeholder="e.g. B+, O+, AB-"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.preferredLanguage}
              </label>
              <select
                value={formData.preferredLanguage}
                onChange={(e) => handleChange('preferredLanguage', e.target.value as Language)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी (Hindi)</option>
                <option value="kn">ಕನ್ನಡ (Kannada)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 2: Emergency Contact */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
            <Phone className="w-4 h-4 text-emerald-500" />
            <span>2. Primary Emergency Contact & Caregiver</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.contactName} *
              </label>
              <input
                type="text"
                value={formData.emergencyContact.name}
                onChange={(e) => handleContactChange('name', e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.contactRelation}
              </label>
              <input
                type="text"
                value={formData.emergencyContact.relation}
                onChange={(e) => handleContactChange('relation', e.target.value)}
                placeholder="e.g. Son, Daughter, Spouse"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.contactPhone} *
              </label>
              <input
                type="text"
                value={formData.emergencyContact.phone}
                onChange={(e) => handleContactChange('phone', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
                required
              />
            </div>
          </div>
        </div>

        {/* Section 3: Known Allergies & Conditions */}
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500 flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-red-500" />
            <span>3. Clinical History & Allergy Profile</span>
          </h3>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.knownAllergies}
              </label>
              <input
                type="text"
                value={allergiesText}
                onChange={(e) => setAllergiesText(e.target.value)}
                placeholder={t.patientSetup.knownAllergiesPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Separate multiple items with commas. Unsure allergy types will be isolated for clinician review.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                {t.patientSetup.existingConditions}
              </label>
              <input
                type="text"
                value={conditionsText}
                onChange={(e) => setConditionsText(e.target.value)}
                placeholder={t.patientSetup.existingConditionsPlaceholder}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-sky-500 focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Submit & Proceed Button */}
        <div className="flex items-center justify-between pt-2">
          {savedSuccess ? (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Rajesh Sharma Persona loaded!
            </span>
          ) : <div />}

          <button
            type="submit"
            className="px-6 py-3 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-sky-600/30 hover:scale-[1.01] active:scale-[0.99] transition-all"
          >
            <span>{t.patientSetup.saveAndContinue}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </form>
    </div>
  );
};
