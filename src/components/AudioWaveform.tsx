import React, { useEffect, useState } from 'react';

interface Props {
  isRecording: boolean;
  isPlaying?: boolean;
}

export const AudioWaveform: React.FC<Props> = ({ isRecording, isPlaying }) => {
  const [bars, setBars] = useState<number[]>([20, 45, 70, 35, 80, 50, 90, 40, 60, 30, 85, 45, 65, 30, 75, 55, 95, 40, 50, 30]);

  useEffect(() => {
    if (!isRecording && !isPlaying) return;
    const interval = setInterval(() => {
      setBars(prev => prev.map(() => Math.floor(Math.random() * 75) + 20));
    }, 120);
    return () => clearInterval(interval);
  }, [isRecording, isPlaying]);

  const active = isRecording || isPlaying;

  return (
    <div className="flex items-center justify-center gap-1 h-12 py-2 px-3 bg-slate-900/90 rounded-xl">
      {bars.map((height, i) => (
        <div
          key={i}
          className={`w-1 rounded-full transition-all duration-100 ${
            isRecording 
              ? 'bg-red-500' 
              : isPlaying 
              ? 'bg-sky-400' 
              : 'bg-slate-600'
          }`}
          style={{ 
            height: active ? `${height}%` : '15%',
            opacity: active ? (i % 2 === 0 ? 1 : 0.8) : 0.4
          }}
        />
      ))}
    </div>
  );
};
