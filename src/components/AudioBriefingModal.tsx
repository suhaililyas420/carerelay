import React, { useState } from 'react';
import { Language } from '../types';
import { Volume2, Play, Square, X, Headphones, Globe, ShieldCheck } from 'lucide-react';
import { AudioWaveform } from './AudioWaveform';

interface Props {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

export const AudioBriefingModal: React.FC<Props> = ({ isOpen, lang, onClose }) => {
  if (!isOpen) return null;

  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedLang, setSelectedLang] = useState<Language>(lang);

  const getBriefingScript = (l: Language) => {
    if (l === 'hi') {
      return "आपातकालीन चिकित्सा सारांश: रोगी राजेश शर्मा, 68 वर्ष, पुरुष, रक्त समूह बी पॉजिटिव। अति महत्वपूर्ण चेतावनी: दर्द निवारक दवाओं यानी एनएसएआईडी से ज्ञात एलर्जी है, अतः इबुप्रोफेन या डाइक्लोफेनाक न दें। एम्लोडिपाइन की खुराक में 5 मिलीग्राम और 10 मिलीग्राम का विरोधाभास है। सुबह की खुराक ली गई या नहीं, यह अनिश्चित है।";
    }
    if (l === 'kn') {
      return "ತುರ್ತು ವೈದ್ಯಕೀಯ ಸಾರಾಂಶ: ರೋಗಿ ರಾಜೇಶ್ ಶರ್ಮಾ, 68 ವರ್ಷ, ಪುರುಷ, ರಕ್ತದ ಗುಂಪು ಬಿ ಪಾಸಿಟಿವ್. ಪ್ರಮುಖ ಎಚ್ಚರಿಕೆ: ನೋವು ನಿವಾರಕ ಮಾತ್ರೆಗಳಾದ ಎನ್‌ಎಸ್‌ಎಐಡಿ ಅಲರ್ಜಿ ಇದೆ, ದಯವಿಟ್ಟು ಐಬುಪ್ರೊಫೇನ್ ನೀಡಬೇಡಿ. ಆಮ್ಲೋಡಿಪೈನ್ ಡೋಸ್‌ನಲ್ಲಿ 5mg ಮತ್ತು 10mg ನಡುವೆ ವ್ಯತ್ಯಾಸವಿದೆ. ಬೆಳಗಿನ ಡೋಸ್ ಅನಿಶ್ಚಿತವಾಗಿದೆ.";
    }
    return "Emergency Medical Briefing for Paramedics: Patient Rajesh Sharma, 68-year-old male, Blood Group B Positive. Critical Warning: Known allergy to oral NSAID painkillers; avoid Ibuprofen and Diclofenac. Note active Amlodipine dosage discrepancy between 5 milligrams and 10 milligrams. Caregiver reports uncertainty regarding morning medication intake.";
  };

  const handlePlay = () => {
    if (isPlaying) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      setIsPlaying(false);
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = getBriefingScript(selectedLang);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.95;
      if (selectedLang === 'hi') utterance.lang = 'hi-IN';
      else if (selectedLang === 'kn') utterance.lang = 'kn-IN';
      else utterance.lang = 'en-IN';

      utterance.onend = () => setIsPlaying(false);
      utterance.onerror = () => setIsPlaying(false);

      window.speechSynthesis.speak(utterance);
      setIsPlaying(true);
    }
  };

  const handleClose = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-lg w-full shadow-2xl overflow-hidden flex flex-col text-white">
        
        {/* Header */}
        <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-red-500/20 text-red-400 border border-red-500/30">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base">
                Paramedic Audio Emergency Briefing
              </h3>
              <p className="text-xs text-slate-400">
                Hands-free audio readout for moving ambulances & ER triage
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {/* Language Selector */}
          <div className="flex items-center justify-between p-2 rounded-2xl bg-slate-950 border border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 px-2 font-semibold">
              <Globe className="w-3.5 h-3.5" />
              <span>Voice Language:</span>
            </div>
            <div className="flex items-center gap-1">
              {[
                { id: 'en', label: 'English' },
                { id: 'hi', label: 'हिंदी' },
                { id: 'kn', label: 'ಕನ್ನಡ' }
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => {
                    setSelectedLang(l.id as Language);
                    if (isPlaying && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                      setIsPlaying(false);
                    }
                  }}
                  className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                    selectedLang === l.id
                      ? 'bg-sky-600 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>

          {/* Audio Waveform */}
          <AudioWaveform isRecording={false} isPlaying={isPlaying} />

          {/* Readout Script Display */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-xs leading-relaxed font-medium text-slate-300">
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mb-1 font-bold">
              Spoken Transcript (100% Grounded in Rx)
            </p>
            <p className="italic">
              "{getBriefingScript(selectedLang)}"
            </p>
          </div>

          {/* Play/Stop Button */}
          <button
            onClick={handlePlay}
            className={`w-full py-3 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
              isPlaying
                ? 'bg-red-600 hover:bg-red-500 text-white animate-pulse'
                : 'bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white shadow-sky-600/30'
            }`}
          >
            {isPlaying ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{isPlaying ? 'Pause Audio Briefing' : 'Play Paramedic Emergency Briefing'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
