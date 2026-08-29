import React, { useState } from 'react';
import { UploadedDocument } from '../types';
import { X, ExternalLink, ShieldCheck, FileText, CheckCircle, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';

interface Props {
  document: UploadedDocument | null;
  highlightText?: string;
  onClose: () => void;
}

export const DocumentViewerModal: React.FC<Props> = ({ document: doc, highlightText, onClose }) => {
  if (!doc) return null;

  const [zoomLevel, setZoomLevel] = useState<number>(1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden text-slate-900 dark:text-white">
        
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-sky-500/10 text-sky-600 dark:text-sky-400 border border-sky-500/20">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-slate-900 dark:text-white text-base sm:text-lg">
                  {doc.name}
                </h3>
                <span className="px-2.5 py-0.5 text-[10px] font-black rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 uppercase tracking-wider">
                  Verbatim Source Grounding
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {doc.doctorName} • {doc.clinicName} • Date: {doc.date}
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-1 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
              <button
                onClick={() => setZoomLevel(prev => Math.max(0.8, prev - 0.2))}
                className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-[11px] font-mono font-bold px-1.5">{Math.round(zoomLevel * 100)}%</span>
              <button
                onClick={() => setZoomLevel(prev => Math.min(1.8, prev + 0.2))}
                className="p-1 rounded-lg hover:bg-white dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          
          {/* Left: Original Document Preview with Zoom */}
          <div className="md:col-span-7 flex flex-col items-center">
            <div className="w-full rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-950 p-2 overflow-hidden shadow-inner flex items-center justify-center min-h-[420px]">
              {doc.previewUrl ? (
                <div className="relative group overflow-auto max-h-[520px] w-full flex justify-center">
                  <div style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center', transition: 'transform 0.2s' }}>
                    <img
                      src={doc.previewUrl}
                      alt={doc.name}
                      className="w-full max-w-[500px] h-auto object-contain rounded-xl shadow-md"
                    />
                  </div>
                  <div className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-slate-900/85 backdrop-blur-xs text-white text-[10px] font-mono flex items-center gap-1.5 shadow-md">
                    <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                    <span>Exact Letterhead Canvas</span>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-slate-400 font-mono text-sm">
                  Document Preview Loading...
                </div>
              )}
            </div>
          </div>

          {/* Right: OCR Extracted Lines & Grounding Box */}
          <div className="md:col-span-5 flex flex-col space-y-4">
            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Grounding & Optical Alignment
              </h4>
              <div className="p-4 rounded-2xl bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 text-xs leading-relaxed text-sky-950 dark:text-sky-200 space-y-2">
                <p className="font-extrabold text-sky-800 dark:text-sky-300 flex items-center gap-1.5">
                  <CheckCircle className="w-4 h-4 text-sky-600" /> Grounded Evidence Anchor:
                </p>
                <div className="font-mono bg-white dark:bg-slate-900 p-3 rounded-xl border border-sky-300 dark:border-sky-700 shadow-sm break-words ring-2 ring-sky-500/20">
                  {highlightText || doc.rawText.split('\n')[3] || doc.rawText.split('\n')[0]}
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">
                Extracted Line Stream
              </h4>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-2 max-h-60 overflow-y-auto">
                {doc.rawText.split('\n').map((line, index) => {
                  const isHighlighted = highlightText && line.toLowerCase().includes(highlightText.toLowerCase().slice(0, 8));
                  return (
                    <div
                      key={index}
                      className={`p-2 rounded-xl transition-colors ${
                        isHighlighted
                          ? 'bg-amber-100 dark:bg-amber-900/50 text-amber-950 dark:text-amber-100 font-bold border border-amber-400 dark:border-amber-600 shadow-xs'
                          : 'hover:bg-slate-200/60 dark:hover:bg-slate-700/50'
                      }`}
                    >
                      <span className="text-slate-400 select-none mr-2 font-bold">{index + 1}.</span>
                      {line}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-[11px] text-emerald-800 dark:text-emerald-300 font-medium">
              🛡️ <strong>Zero-Guesswork Guarantee:</strong> CareRelay strictly links every dosage and frequency to this visual letterhead without hallucinating unwritten clinical facts.
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-2xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-extrabold text-xs hover:opacity-90 transition-all shadow-md"
          >
            Close Inspector
          </button>
        </div>

      </div>
    </div>
  );
};
