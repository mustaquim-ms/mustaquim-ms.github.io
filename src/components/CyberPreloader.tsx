import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CyberPreloaderProps {
  onComplete: () => void;
}

const BOOT_PHASES = [
  'Initializing Zero-Trust Identity Perimeter',
  'Synchronizing Dual-WAN & Mesh Telemetry',
  'Calibrating 3D Spatial Viewport',
  'Clearance Verified · Welcome',
];

const SCRAMBLE_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%*';
const TARGET_TITLE = 'MUSTAQUIM AHMAD';

export const CyberPreloader: React.FC<CyberPreloaderProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [displayTitle, setDisplayTitle] = useState(TARGET_TITLE);
  const [logoFailed, setLogoFailed] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      onComplete();
      return;
    }

    const totalDuration = 1750;
    const start = performance.now();
    let rafId = 0;
    let finishTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const linear = Math.min(1, elapsed / totalDuration);
      // Smooth ease-out curve so final percent settles gracefully
      const eased = 1 - Math.pow(1 - linear, 2.4);
      const pct = Math.min(100, Math.round(eased * 100));
      setProgress(pct);

      // Smooth character lock-in from left to right
      const lockedCount = Math.floor(eased * TARGET_TITLE.length);
      const nextTitle = TARGET_TITLE.split('')
        .map((char, idx) => {
          if (char === ' ') return ' ';
          if (idx < lockedCount) return char;
          return SCRAMBLE_GLYPHS[(Math.floor(elapsed / 36) + idx * 7) % SCRAMBLE_GLYPHS.length];
        })
        .join('');
      setDisplayTitle(nextTitle);

      if (linear < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayTitle(TARGET_TITLE);
        setIsExiting(true);
        finishTimer = window.setTimeout(onComplete, 520);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(finishTimer);
    };
  }, [onComplete]);

  const phaseIndex =
    progress < 30 ? 0 : progress < 65 ? 1 : progress < 95 ? 2 : 3;

  const ringRadius = 62;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const dashOffset = ringCircumference * (1 - progress / 100);

  const handleSkip = () => {
    if (isExiting) return;
    setProgress(100);
    setDisplayTitle(TARGET_TITLE);
    setIsExiting(true);
    window.setTimeout(onComplete, 380);
  };

  return (
    <div
      className="fixed inset-0 z-[999999] pointer-events-auto overflow-hidden select-none"
      role="status"
      aria-label="Loading Mustaquim Ahmad Portfolio"
    >
      {/* Split Curtain Top Panel */}
      <div
        className={`absolute inset-x-0 top-0 h-1/2 bg-[#03050a] border-b border-[#6ee7b7]/20 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? '-translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Split Curtain Bottom Panel */}
      <div
        className={`absolute inset-x-0 bottom-0 h-1/2 bg-[#03050a] border-t border-[#e5c17a]/20 transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          isExiting ? 'translate-y-full' : 'translate-y-0'
        }`}
      />

      {/* Ambient Atmospheric Backdrop */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-400 ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-radial from-[#6ee7b7]/14 via-[#e5c17a]/6 to-transparent blur-3xl" />

        {/* Corner Calibration Brackets */}
        <div className="hidden sm:block absolute top-8 left-8 w-8 h-8 border-t border-l border-[#6ee7b7]/35" />
        <div className="hidden sm:block absolute top-8 right-8 w-8 h-8 border-t border-r border-[#6ee7b7]/35" />
        <div className="hidden sm:block absolute bottom-8 left-8 w-8 h-8 border-b border-l border-[#e5c17a]/35" />
        <div className="hidden sm:block absolute bottom-8 right-8 w-8 h-8 border-b border-r border-[#e5c17a]/35" />
      </div>

      {/* Central Orbital Mechanism */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{
          opacity: isExiting ? 0 : 1,
          scale: isExiting ? 1.06 : 1,
        }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full h-full flex flex-col items-center justify-center px-6"
      >
        <div className="relative w-44 h-44 flex items-center justify-center">
          {/* Precision Multi-Ring SVG */}
          <svg
            viewBox="0 0 160 160"
            className="w-full h-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="preloaderArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6ee7b7" />
                <stop offset="55%" stopColor="#38bdf8" />
                <stop offset="100%" stopColor="#e5c17a" />
              </linearGradient>
            </defs>

            {/* Outer Slowly Rotating Calibration Ticks */}
            <g className="origin-center animate-[spin_14s_linear_infinite]">
              {Array.from({ length: 36 }).map((_, i) => {
                const angle = (i * 10 * Math.PI) / 180;
                const inner = i % 3 === 0 ? 71 : 74;
                const outer = 78;
                const x1 = 80 + Math.cos(angle) * inner;
                const y1 = 80 + Math.sin(angle) * inner;
                const x2 = 80 + Math.cos(angle) * outer;
                const y2 = 80 + Math.sin(angle) * outer;
                return (
                  <line
                    key={i}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={i % 3 === 0 ? '#6ee7b7' : 'rgba(255,255,255,0.22)'}
                    strokeWidth={i % 3 === 0 ? 1.4 : 0.9}
                    strokeLinecap="round"
                  />
                );
              })}
            </g>

            {/* Counter-Rotating Gold Dashed Ring */}
            <circle
              cx="80"
              cy="80"
              r="52"
              fill="none"
              stroke="#e5c17a"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeDasharray="10 14 4 14"
              className="origin-center animate-[spin_5.5s_linear_infinite_reverse]"
            />

            {/* Base Progress Track */}
            <circle
              cx="80"
              cy="80"
              r={ringRadius}
              fill="none"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="2.5"
            />

            {/* Live Sweeping Gradient Progress Arc */}
            <circle
              cx="80"
              cy="80"
              r={ringRadius}
              fill="none"
              stroke="url(#preloaderArcGrad)"
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={ringCircumference}
              strokeDashoffset={dashOffset}
              transform="rotate(-90 80 80)"
            />
          </svg>

          {/* Center Brand Emblem */}
          <div className="absolute w-20 h-20 rounded-full bg-[#070b14] border border-[#6ee7b7]/45 shadow-[0_0_32px_rgba(110,231,183,0.28)] flex items-center justify-center overflow-hidden">
            {!logoFailed ? (
              <img
                src="/assets/logo.png"
                alt="Mustaquim Ahmad"
                className="w-full h-full object-cover"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="font-mono text-lg font-extrabold tracking-widest text-[#6ee7b7]">
                MA
              </span>
            )}
          </div>
        </div>

        {/* Identity Lock-In & Numeric Readout */}
        <div className="mt-7 text-center">
          <div className="font-mono text-xs sm:text-sm font-bold tracking-[0.3em] text-white">
            {displayTitle}
          </div>

          <div className="mt-2.5 flex items-center justify-center gap-3 text-xs font-mono">
            <span className="text-[#6ee7b7] font-bold tabular-nums w-10 text-right">
              {String(progress).padStart(2, '0')}%
            </span>
            <span className="text-slate-600" aria-hidden="true">
              /
            </span>
            <span className="text-slate-300 min-w-[230px] text-left">
              {BOOT_PHASES[phaseIndex]}
            </span>
          </div>
        </div>

        {/* Minimal Horizontal Sweep Line */}
        <div className="mt-5 w-64 sm:w-72 h-[2px] rounded-full bg-white/[0.08] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#6ee7b7] via-[#38bdf8] to-[#e5c17a] transition-[width] duration-75"
            style={{ width: `${progress}%` }}
          />
        </div>

        <button
          type="button"
          onClick={handleSkip}
          className="mt-7 px-4 py-1.5 text-xs font-medium text-slate-400 hover:text-white border border-white/10 hover:border-[#6ee7b7]/40 rounded-full cursor-pointer transition-colors"
        >
          Skip Intro
        </button>
      </motion.div>
    </div>
  );
};
