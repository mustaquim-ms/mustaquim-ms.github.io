import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { soundFx } from '../utils/audio';
import {
  ArrowUpRight,
  FileText,
  Keyboard,
  Mail,
  Sparkles,
  Terminal,
  X,
} from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onOpenAdvisor: () => void;
  onOpenResume: () => void;
  onOpenContact: () => void;
}

const SHORTCUTS = [
  { keys: ['Ctrl', 'K'], alt: ['⌘', 'K'], label: 'Open / Toggle NOC-SENTINEL Operations CLI' },
  { keys: ['?'], label: 'Open this Keyboard Shortcuts Guide' },
  { keys: ['Esc'], label: 'Close any open modal, case study, or drawer' },
  { keys: ['Tab'], label: 'Autocomplete commands inside Operations CLI' },
  { keys: ['↑', '↓'], label: 'Browse previous command history inside CLI' },
  { keys: ['Enter'], label: 'Execute terminal commands or AI Advisor prompts' },
];

const QUICK_JUMPS = [
  { label: 'Featured Deployments', href: '#projects' },
  { label: 'Published Research', href: '#research' },
  { label: 'Active Defense Mesh', href: '#mesh' },
  { label: 'Career Progression', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
  onOpenTerminal,
  onOpenAdvisor,
  onOpenResume,
  onOpenContact,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const jumpTo = (href: string) => {
    soundFx.playTick(1050, 0.025);
    onClose();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03050a]/92"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#070b14] border border-white/15 rounded-3xl shadow-2xl p-6 sm:p-8"
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b border-white/[0.08]">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#e5c17a] mb-1.5">
              <Keyboard className="w-3.5 h-3.5" />
              <span>Command Cheat-Sheet</span>
            </div>
            <h3
              id="shortcuts-modal-title"
              className="text-2xl font-extrabold tracking-tight text-white"
            >
              Keyboard{' '}
              <span className="font-serif italic font-normal text-[#6ee7b7]">
                Shortcuts
              </span>
            </h3>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playTick(700, 0.02);
              onClose();
            }}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
            aria-label="Close keyboard shortcuts modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shortcut Key List */}
        <div className="space-y-2.5 mb-7">
          {SHORTCUTS.map((item) => (
            <div
              key={item.label}
              className="flex flex-wrap items-center justify-between gap-3 py-2.5 px-3.5 rounded-xl bg-[#03050a] border border-white/[0.06]"
            >
              <span className="text-xs sm:text-sm text-slate-300">{item.label}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                {item.keys.map((k) => (
                  <kbd
                    key={k}
                    className="px-2 py-1 text-[11px] font-mono font-semibold text-[#6ee7b7] bg-[#070b14] border border-[#6ee7b7]/30 rounded-md"
                  >
                    {k}
                  </kbd>
                ))}
                {item.alt && (
                  <>
                    <span className="text-[11px] text-slate-500">/</span>
                    {item.alt.map((k) => (
                      <kbd
                        key={`alt-${k}`}
                        className="px-2 py-1 text-[11px] font-mono font-semibold text-[#e5c17a] bg-[#070b14] border border-[#e5c17a]/30 rounded-md"
                      >
                        {k}
                      </kbd>
                    ))}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <div className="text-xs font-semibold text-[#e5c17a] mb-3">
            Quick Launch Consoles
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1050, 0.03);
                onClose();
                onOpenTerminal();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#03050a] border border-white/10 hover:border-[#6ee7b7]/50 text-xs font-semibold text-slate-200 hover:text-[#6ee7b7] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>CLI</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1050, 0.03);
                onClose();
                onOpenAdvisor();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#03050a] border border-white/10 hover:border-[#6ee7b7]/50 text-xs font-semibold text-slate-200 hover:text-[#6ee7b7] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Advisor</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1050, 0.03);
                onClose();
                onOpenResume();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#03050a] border border-white/10 hover:border-[#e5c17a]/50 text-xs font-semibold text-slate-200 hover:text-[#e5c17a] transition-colors cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Dossier</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1050, 0.03);
                onClose();
                onOpenContact();
              }}
              className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#03050a] border border-white/10 hover:border-[#e5c17a]/50 text-xs font-semibold text-slate-200 hover:text-[#e5c17a] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Contact</span>
            </button>
          </div>
        </div>

        {/* Section Jump Links */}
        <div className="pt-5 border-t border-white/[0.08]">
          <div className="text-xs font-semibold text-slate-400 mb-3">
            Jump to Section
          </div>
          <div className="flex flex-wrap gap-2">
            {QUICK_JUMPS.map((jump) => (
              <button
                key={jump.href}
                type="button"
                onClick={() => jumpTo(jump.href)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/[0.04] hover:bg-[#6ee7b7]/12 border border-white/10 hover:border-[#6ee7b7]/40 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{jump.label}</span>
                <ArrowUpRight className="w-3 h-3 text-[#6ee7b7]" />
              </button>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};
