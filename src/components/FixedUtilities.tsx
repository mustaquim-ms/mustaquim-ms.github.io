import React, { useState } from 'react';
import { soundFx } from '../utils/audio';
import { Volume2, VolumeX, Skull, ChevronUp, Terminal, Keyboard } from 'lucide-react';

interface FixedUtilitiesProps {
  isScrolled: boolean;
  onTriggerDefcon: () => void;
  onOpenTerminal: () => void;
  onOpenShortcuts: () => void;
}

export const FixedUtilities: React.FC<FixedUtilitiesProps> = ({
  isScrolled,
  onTriggerDefcon,
  onOpenTerminal,
  onOpenShortcuts,
}) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundFx.getSoundEnabled());

  const handleToggleSound = () => {
    const next = soundFx.toggleMute();
    setSoundEnabled(next);
  };

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    soundFx.playTick(1200, 0.03);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-center gap-2.5">
      {isScrolled && (
        <button
          type="button"
          onClick={handleScrollToTop}
          className="w-11 h-11 rounded-full bg-[#070b14]/95 text-slate-200 border border-white/15 hover:border-[#6ee7b7] hover:text-[#6ee7b7] flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
          title="Return to Top"
          aria-label="Scroll to top"
        >
          <ChevronUp className="w-4 h-4" />
        </button>
      )}

      <button
        type="button"
        onClick={() => {
          soundFx.playTick(1000, 0.025);
          onOpenShortcuts();
        }}
        className="w-11 h-11 rounded-full bg-[#070b14]/95 text-slate-300 border border-white/15 hover:border-[#6ee7b7] hover:text-[#6ee7b7] flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
        title="Keyboard Shortcuts (?)"
        aria-label="Open Keyboard Shortcuts Guide"
      >
        <Keyboard className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => {
          soundFx.playTick(1050, 0.03);
          onOpenTerminal();
        }}
        className="w-11 h-11 rounded-full bg-[#070b14]/95 text-[#e5c17a] border border-white/15 hover:border-[#e5c17a] hover:bg-[#e5c17a] hover:text-[#03050a] flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
        title="Operations CLI (Ctrl+K)"
        aria-label="Open Operations Terminal"
      >
        <Terminal className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={() => {
          soundFx.playTick(300, 0.1);
          onTriggerDefcon();
        }}
        className="w-11 h-11 rounded-full bg-[#070b14]/95 text-[#fb7185] border border-white/15 hover:border-[#fb7185] hover:bg-[#fb7185] hover:text-[#03050a] flex items-center justify-center transition-all duration-200 shadow-lg cursor-pointer"
        title="DEFCON 1 Lockdown Simulation"
        aria-label="Trigger DEFCON 1 protocol"
      >
        <Skull className="w-4 h-4" />
      </button>

      <button
        type="button"
        onClick={handleToggleSound}
        className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 shadow-lg cursor-pointer ${
          soundEnabled
            ? 'bg-[#6ee7b7] text-[#03050a] border-[#6ee7b7]'
            : 'bg-[#070b14]/95 text-[#6ee7b7] border-white/15 hover:border-[#6ee7b7]'
        }`}
        title={soundEnabled ? 'Mute Audio Feedback' : 'Enable Audio Synthesizer'}
        aria-label="Toggle sound"
      >
        {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
      </button>
    </div>
  );
};
