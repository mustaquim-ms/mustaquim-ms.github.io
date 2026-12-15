import React, { useState, useEffect } from 'react';

interface CyberPreloaderProps {
  onComplete: () => void;
}

export const CyberPreloader: React.FC<CyberPreloaderProps> = ({ onComplete }) => {
  const [msgIndex, setMsgIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);

  const messages = [
    'Initializing Zero-Trust Perimeter',
    'Calibrating Telemetry Matrix',
    'Preparing Interactive 3D Viewport',
    'Session Ready',
  ];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const interval = window.setInterval(() => {
      setMsgIndex((prev) => (prev < messages.length - 1 ? prev + 1 : prev));
    }, 300);

    const timer = window.setTimeout(() => {
      setIsFading(true);
      window.setTimeout(onComplete, 360);
    }, 1250);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, [onComplete, messages.length]);

  return (
    <div
      className={`fixed inset-0 z-[999999] bg-[#03050a] flex flex-col items-center justify-center transition-opacity duration-400 ${
        isFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div className="w-3.5 h-3.5 rounded-full bg-[#6ee7b7] shadow-[0_0_28px_rgba(110,231,183,0.8)]" />
        <div
          className="absolute w-14 h-14 rounded-full border-t border-b border-[#6ee7b7]/80 animate-spin"
          style={{ animationDuration: '1.15s' }}
        />
        <div
          className="absolute w-22 h-22 rounded-full border-l border-r border-[#e5c17a]/70 animate-spin"
          style={{ animationDuration: '1.9s', animationDirection: 'reverse' }}
        />
      </div>

      <div className="mt-7 font-mono text-xs tracking-wider text-slate-300">
        {messages[msgIndex]}
      </div>

      <button
        type="button"
        onClick={onComplete}
        className="mt-5 px-4 py-1.5 text-xs text-slate-400 hover:text-white border border-white/10 rounded-full cursor-pointer transition-colors"
      >
        Skip Intro
      </button>
    </div>
  );
};
