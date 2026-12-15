import React, { useEffect, useState } from "react";
import {
  Bot,
  Briefcase,
  Check,
  Copy,
  Loader2,
  Send,
  Sparkles,
  X,
  AlertCircle,
} from "lucide-react";
import { soundFx } from "../utils/audio";

interface AdvisorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdvisorMode = "qa" | "jd-match";

const QA_STARTERS = [
  "How did Mustaquim maintain 99.9% Dual-WAN uptime at Omnicare?",
  "Summarize his Zero-Trust, Entra ID & Intune security architecture.",
  "Explain his 3 peer-reviewed Zenodo research papers on AIOps.",
  "What custom Linux & Python infrastructure systems has he shipped?",
];

const JD_STARTERS = [
  "Senior Infrastructure & Security Engineer: 5+ yrs Windows/Linux servers, Azure AD/Intune, FortiGate/MikroTik Dual-WAN failover, PowerShell/Python automation, and ITIL SLA ownership.",
  "Cybersecurity Operations Specialist: Endpoint EDR/DLP hardening, SSH/perimeter threat containment, SOC triage, CIS compliance benchmarks, and SIEM/telemetry analysis.",
];

export const AdvisorModal: React.FC<AdvisorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [mode, setMode] = useState<AdvisorMode>("qa");
  const [input, setInput] = useState("");
  const [answer, setAnswer] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastPrompt, setLastPrompt] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const submitQuery = async (
    overrideText?: string,
    overrideMode?: AdvisorMode,
  ) => {
    const activeMode = overrideMode ?? mode;
    const text = (overrideText ?? input).trim();
    if (!text || isLoading) return;

    soundFx.playTick(1050, 0.025);
    setIsLoading(true);
    setErrorMsg("");
    setLastPrompt(text);

    try {
      const response = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: text, mode: activeMode }),
      });
      const data = (await response.json()) as {
        answer?: string;
        error?: string;
      };

      if (!response.ok) {
        setErrorMsg(data.error || "Advisor service returned an error.");
        setAnswer("");
        return;
      }

      setAnswer(data.answer || "");
      soundFx.playChime(740, 0.12);
    } catch {
      setErrorMsg(
        "Network error reaching the Advisor backend. Ensure the server is running.",
      );
      setAnswer("");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!answer) return;
    try {
      await navigator.clipboard.writeText(answer);
      setCopied(true);
      soundFx.playTick(1150, 0.02);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const starters = mode === "qa" ? QA_STARTERS : JD_STARTERS;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#010308]/92"
      role="dialog"
      aria-modal="true"
      aria-label="AI Career & Architecture Advisor"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] bg-[#050914] border border-[#6ee7b7]/35 rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 sm:px-8 py-5 border-b border-white/[0.08] bg-[#080d1a]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-[#6ee7b7]/12 border border-[#6ee7b7]/35 flex items-center justify-center shrink-0">
              <Bot className="w-5 h-5 text-[#6ee7b7]" />
            </div>
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-bold text-white truncate">
                AI Career &amp; Architecture Advisor
              </div>
              <div className="text-xs text-slate-400 truncate">
                Grounded strictly in Mustaquim Ahmad’s verified dossier, DOIs
                &amp; deployments
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundFx.playTick(700, 0.02);
              onClose();
            }}
            className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
            aria-label="Close AI Advisor"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode Switcher */}
        <div className="px-6 sm:px-8 py-3.5 border-b border-white/[0.06] bg-[#060b16] flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMode("qa");
              soundFx.playTick(950, 0.02);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === "qa"
                ? "bg-[#6ee7b7]/15 text-[#6ee7b7] border border-[#6ee7b7]/40"
                : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.08]"
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask Engineering Question</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMode("jd-match");
              soundFx.playTick(950, 0.02);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              mode === "jd-match"
                ? "bg-[#e5c17a]/15 text-[#e5c17a] border border-[#e5c17a]/40"
                : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.08]"
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            <span>Match Job Description</span>
          </button>
        </div>

        {/* Body */}
        <div
          className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6"
          data-lenis-prevent
        >
          {/* Starter Prompts */}
          <div>
            <div className="text-xs font-medium text-slate-400 mb-2.5">
              {mode === "qa"
                ? "Suggested Architecture & Experience Queries"
                : "Sample Role Requirements to Evaluate"}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {starters.map((prompt, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setInput(prompt);
                    void submitQuery(prompt, mode);
                  }}
                  disabled={isLoading}
                  className="text-left p-3 rounded-xl bg-white/[0.025] hover:bg-white/[0.06] border border-white/[0.08] hover:border-[#6ee7b7]/35 text-xs text-slate-300 hover:text-white transition-colors cursor-pointer leading-relaxed disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void submitQuery();
            }}
            className="space-y-3"
          >
            <label
              htmlFor="advisor-input"
              className="block text-xs font-medium text-slate-300"
            >
              {mode === "qa"
                ? "Ask about infrastructure, cybersecurity deployments, or research"
                : "Paste a job description or technical requirements list"}
            </label>
            <textarea
              id="advisor-input"
              rows={mode === "jd-match" ? 4 : 3}
              maxLength={3000}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                mode === "qa"
                  ? "e.g., Walk me through how Mustaquim handled healthcare HMS/EMR continuity and 500+ enterprise assets..."
                  : "Paste role responsibilities, required stack, and security/networking expectations..."
              }
              className="w-full rounded-2xl bg-[#03050a] border border-white/12 focus:border-[#6ee7b7]/60 px-4 py-3 text-sm text-white placeholder:text-slate-600 outline-none resize-y transition-colors"
            />
            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] font-mono text-slate-500 tabular-nums">
                {input.length} / 3000 chars
              </span>
              <button
                type="submit"
                disabled={isLoading || input.trim().length === 0}
                className="btn-cyber text-xs px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap shrink-0"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Analyzing Dossier...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5" />
                    <span>
                      {mode === "qa" ? "Ask Advisor" : "Evaluate Role Fit"}
                    </span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Error State */}
          {errorMsg && (
            <div className="p-4 rounded-2xl bg-red-500/10 border border-red-400/35 flex items-start gap-3 text-xs text-red-200 leading-relaxed">
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <div>{errorMsg}</div>
            </div>
          )}

          {/* Response Card */}
          {answer && (
            <div className="p-5 sm:p-6 rounded-2xl bg-[#03060f] border border-[#6ee7b7]/30 space-y-3">
              <div className="flex items-center justify-between gap-3 border-b border-white/[0.08] pb-3">
                <div className="text-xs font-semibold text-[#6ee7b7] truncate">
                  Verified Dossier Brief
                  {lastPrompt
                    ? ` · "${lastPrompt.slice(0, 48)}${lastPrompt.length > 48 ? "..." : ""}"`
                    : ""}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#6ee7b7]" />
                      <span className="text-[#6ee7b7]">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Brief</span>
                    </>
                  )}
                </button>
              </div>
              <div className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">
                {answer}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
