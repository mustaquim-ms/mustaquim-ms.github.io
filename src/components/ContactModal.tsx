import React, { useEffect, useState } from 'react';
import { Check, Clock, Copy, Mail, Send, ShieldCheck, UserPlus, X } from 'lucide-react';
import { soundFx } from '../utils/audio';
import { downloadMustaquimVCard, useDhakaClock } from '../utils/vcard';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCOPES = [
  'Infrastructure & HA Networks',
  'Zero-Trust Cybersecurity',
  'AIOps / ML Engineering',
  'Full-Time Leadership Role',
] as const;

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [selectedScope, setSelectedScope] = useState<string>(SCOPES[0]);
  const [senderName, setSenderName] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const { timeStr, dayStr } = useDhakaClock();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const email = 'mustaquimmahmad@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      soundFx.playTick(1150, 0.025);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const mailtoHref = (() => {
    const subject = encodeURIComponent(
      `[${selectedScope}] Inquiry from ${senderName.trim() || 'Prospective Partner'}${
        organization.trim() ? ` (${organization.trim()})` : ''
      }`
    );
    const body = encodeURIComponent(
      `Engagement Scope: ${selectedScope}\nName: ${senderName.trim() || 'N/A'}\nOrganization: ${
        organization.trim() || 'N/A'
      }\n\nProject / Role Brief:\n${message.trim() || 'Hello Mustaquim, I would like to discuss an infrastructure / cybersecurity opportunity.'}`
    );
    return `mailto:${email}?subject=${subject}&body=${body}`;
  })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#010308]/92"
      role="dialog"
      aria-modal="true"
      aria-label="Consultation & Project Brief"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-xl bg-[#050914] border border-[#6ee7b7]/35 rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.95)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-5 border-b border-white/[0.08] bg-[#080d1a]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#6ee7b7]/12 border border-[#6ee7b7]/35 flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5 text-[#6ee7b7]" />
            </div>
            <div>
              <div className="text-base font-bold text-white">Consultation &amp; Project Brief</div>
              <div className="text-xs text-slate-400">
                Direct engineering engagement with Mustaquim Ahmad
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
            aria-label="Close contact drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Direct Email Copy Card + Live Dhaka Time & vCard */}
          <div className="p-4 rounded-2xl bg-[#03050a] border border-white/10 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono text-slate-400">Direct Email Channel</div>
                <div className="text-sm font-bold text-white mt-0.5">{email}</div>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/[0.05] hover:bg-[#6ee7b7]/15 border border-white/10 hover:border-[#6ee7b7]/40 text-xs font-semibold text-slate-200 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6ee7b7]" />
                      <span className="text-[#6ee7b7]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playChime(780, 0.08);
                    downloadMustaquimVCard();
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#e5c17a]/12 hover:bg-[#e5c17a]/22 border border-[#e5c17a]/35 text-xs font-semibold text-[#e5c17a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <UserPlus className="w-3.5 h-3.5" />
                  <span>Save vCard</span>
                </button>
              </div>
            </div>

            <div className="pt-2.5 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono tabular-nums">
              <span className="inline-flex items-center gap-1.5 text-slate-300">
                <Clock className="w-3.5 h-3.5 text-[#6ee7b7]" />
                <span>Dhaka, BD (UTC+6) · {dayStr}</span>
              </span>
              <span className="text-[#6ee7b7] font-semibold">{timeStr}</span>
            </div>
          </div>

          {/* Scope Picker */}
          <div>
            <div className="text-xs font-medium text-slate-300 mb-2">Select Engagement Scope</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SCOPES.map((scope) => (
                <button
                  key={scope}
                  type="button"
                  onClick={() => {
                    setSelectedScope(scope);
                    soundFx.playTick(920, 0.02);
                  }}
                  className={`text-left px-3.5 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    selectedScope === scope
                      ? 'bg-[#6ee7b7]/15 text-[#6ee7b7] border-[#6ee7b7]/45'
                      : 'bg-[#03050a] text-slate-400 hover:text-white border-white/10'
                  }`}
                >
                  {scope}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="brief-name" className="block text-xs text-slate-400 mb-1.5">
                Your Name
              </label>
              <input
                id="brief-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full rounded-xl bg-[#03050a] border border-white/12 focus:border-[#6ee7b7]/55 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none"
              />
            </div>
            <div>
              <label htmlFor="brief-org" className="block text-xs text-slate-400 mb-1.5">
                Organization / Team
              </label>
              <input
                id="brief-org"
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="Acme Health / Security Ops"
                className="w-full rounded-xl bg-[#03050a] border border-white/12 focus:border-[#6ee7b7]/55 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="brief-message" className="block text-xs text-slate-400 mb-1.5">
              Architecture Context or Role Brief
            </label>
            <textarea
              id="brief-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Outline timeline, infrastructure environment, or security goals..."
              className="w-full rounded-xl bg-[#03050a] border border-white/12 focus:border-[#6ee7b7]/55 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 outline-none resize-y"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/[0.08]">
            <div className="inline-flex items-center gap-1.5 text-[11px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#6ee7b7]" />
              <span>Typical response within 24 hours</span>
            </div>

            <a
              href={mailtoHref}
              onClick={() => soundFx.playTick(1100, 0.03)}
              className="btn-cyber text-xs px-5 py-2.5 whitespace-nowrap shrink-0 no-underline"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open Pre-Filled Brief in Mail</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
