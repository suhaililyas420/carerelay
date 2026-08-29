import React, { useState, useEffect } from 'react';
import { Camera, QrCode, CheckCircle2, ShieldCheck, X, Sparkles, Smartphone, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

interface Props {
  isOpen: boolean;
  token: string;
  patientName: string;
  onScanSuccess: () => void;
  onClose: () => void;
}

export const QRScannerModal: React.FC<Props> = ({
  isOpen,
  token,
  patientName,
  onScanSuccess,
  onClose
}) => {
  if (!isOpen) return null;

  const [scanState, setScanState] = useState<'scanning' | 'found' | 'opening'>('scanning');

  useEffect(() => {
    const timer1 = setTimeout(() => {
      setScanState('found');
      try {
        confetti({ particleCount: 30, spread: 40 });
      } catch (e) {}
    }, 1800);

    return () => clearTimeout(timer1);
  }, []);

  const handleOpenIntake = () => {
    setScanState('opening');
    setTimeout(() => {
      onScanSuccess();
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-md w-full shadow-2xl overflow-hidden flex flex-col text-white">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/60">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base">
                Simulate Doctor / Paramedic Scan
              </h3>
              <p className="text-[11px] text-slate-400">
                Live mobile QR scanning & token intake simulation
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Smartphone Camera Viewfinder Simulation */}
        <div className="p-6 flex flex-col items-center">
          <div className="relative w-64 h-64 rounded-3xl bg-black border-2 border-slate-700 overflow-hidden flex items-center justify-center shadow-inner group">
            
            {/* Viewfinder Target Corners */}
            <div className="absolute top-4 left-4 w-7 h-7 border-t-4 border-l-4 border-sky-400 rounded-tl-lg" />
            <div className="absolute top-4 right-4 w-7 h-7 border-t-4 border-r-4 border-sky-400 rounded-tr-lg" />
            <div className="absolute bottom-4 left-4 w-7 h-7 border-b-4 border-l-4 border-sky-400 rounded-bl-lg" />
            <div className="absolute bottom-4 right-4 w-7 h-7 border-b-4 border-r-4 border-sky-400 rounded-br-lg" />

            {/* Scanning Laser Beam */}
            {scanState === 'scanning' && (
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-red-500 to-transparent animate-pulse"
                   style={{
                     animation: 'scanLaser 1.8s ease-in-out infinite alternate',
                     top: '40%'
                   }} 
              />
            )}

            {/* QR Mockup in Center */}
            <div className={`p-4 rounded-2xl bg-white transition-transform duration-500 ${scanState === 'found' ? 'scale-105 ring-4 ring-emerald-500' : 'opacity-80'}`}>
              <QrCode className="w-24 h-24 text-slate-900" />
            </div>

            {/* Status Overlay */}
            <div className="absolute bottom-3 inset-x-4 py-1.5 px-3 rounded-xl bg-slate-950/80 backdrop-blur-md border border-white/10 text-center text-xs font-mono">
              {scanState === 'scanning' && (
                <span className="text-sky-300 animate-pulse flex items-center justify-center gap-1.5">
                  <Camera className="w-3.5 h-3.5" /> Aiming at CareRelay QR...
                </span>
              )}
              {scanState === 'found' && (
                <span className="text-emerald-400 font-bold flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Token {token} Verified
                </span>
              )}
              {scanState === 'opening' && (
                <span className="text-sky-300 font-bold">
                  Decentralized Handoff Loading...
                </span>
              )}
            </div>
          </div>

          {/* Scanned Handoff Card */}
          {scanState !== 'scanning' ? (
            <div className="mt-5 w-full p-4 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-xs space-y-2 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400">
                  Verified Patient Handoff
                </span>
                <span className="text-[10px] font-mono text-slate-400">
                  Zero Login • Read-Only
                </span>
              </div>
              <p className="font-extrabold text-sm text-white">{patientName} (68M, B+)</p>
              <p className="text-slate-300 text-[11px]">
                High-Priority: Oral NSAID allergy flagged + Amlodipine dosage discrepancy.
              </p>
            </div>
          ) : (
            <p className="text-xs text-slate-400 text-center mt-4">
              Simulating ER attending doctor scanning the patient's phone screen...
            </p>
          )}

          {/* Action Button */}
          <div className="mt-6 w-full">
            <button
              onClick={handleOpenIntake}
              disabled={scanState === 'scanning'}
              className={`w-full py-3 rounded-2xl font-extrabold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                scanState !== 'scanning'
                  ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-sky-600/30 hover:scale-[1.01]'
                  : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
            >
              <span>{scanState === 'scanning' ? 'Detecting QR...' : 'Open Clinician Intake Portal'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
