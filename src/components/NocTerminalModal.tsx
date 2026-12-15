import React, { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import {
  SKILLS_DATA,
  RESEARCH_DATA,
  PROJECTS_DATA,
  CERTIFICATIONS_DATA,
} from "../data/portfolioData";
import { soundFx } from "../utils/audio";
import {
  Terminal,
  X,
  ShieldCheck,
  Sparkles,
  CornerDownLeft,
} from "lucide-react";

interface NocTerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onTriggerDefcon: () => void;
  onOpenResume: () => void;
}

interface LogLine {
  id: number;
  type: "cmd" | "out" | "success" | "warn" | "accent";
  text: string;
}

const CTF_FLAG = "MUSTAQUIM{ZERO_TRUST_RESILIENCE}";
const CTF_BASE64 = "TVVTVEFRVUlNe1pFUk9fVFJVU1RfUkVTSUxJRU5DRX0=";

const AVAILABLE_COMMANDS = [
  "help",
  "whoami",
  "status",
  "scan --mesh",
  "ask",
  "skills",
  "research",
  "certs",
  "ctf",
  "unlock",
  "resume",
  "defcon",
  "clear",
  "exit",
];

const INITIAL_LOGS: LogLine[] = [
  {
    id: 1,
    type: "accent",
    text: "NOC-SENTINEL CLI v4.2 // SECURE TELEMETRY CONSOLE",
  },
  {
    id: 2,
    type: "out",
    text: "Authenticated session: guest@mustaquim-ops (Zero-Trust Read-Only)",
  },
  {
    id: 3,
    type: "out",
    text: 'Type "help" for commands, "ask <question>" for AI Advisor, or try "ctf".',
  },
];

export const NocTerminalModal: React.FC<NocTerminalModalProps> = ({
  isOpen,
  onClose,
  onTriggerDefcon,
  onOpenResume,
}) => {
  const [logs, setLogs] = useState<LogLine[]>(INITIAL_LOGS);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState<number>(-1);
  const [ctfSolved, setCtfSolved] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(10);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      const t = window.setTimeout(() => inputRef.current?.focus(), 80);
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [isOpen]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const pushLines = (
    entries: Array<{ type: LogLine["type"]; text: string }>,
  ) => {
    setLogs((prev) => [
      ...prev,
      ...entries.map((entry) => ({
        id: nextId.current++,
        type: entry.type,
        text: entry.text,
      })),
    ]);
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    soundFx.playTick(1100, 0.02);
    setHistory((prev) => [trimmed, ...prev].slice(0, 30));
    setHistoryIdx(-1);

    const [cmdLower, ...rest] = trimmed.toLowerCase().split(/\s+/);
    const arg = trimmed.slice(cmdLower.length).trim();

    pushLines([{ type: "cmd", text: `ops@mustaquim:~$ ${trimmed}` }]);

    if (cmdLower === "clear") {
      setLogs([]);
      return;
    }

    if (cmdLower === "exit" || cmdLower === "quit") {
      onClose();
      return;
    }

    if (cmdLower === "help") {
      pushLines([
        { type: "accent", text: "AVAILABLE COMMANDS:" },
        {
          type: "out",
          text: "  whoami            Identity dossier & operational mandate",
        },
        {
          type: "out",
          text: "  status            Live infrastructure SLA & deployment telemetry",
        },
        {
          type: "out",
          text: "  scan --mesh       Run synthetic Zero-Trust perimeter sweep",
        },
        {
          type: "out",
          text: "  ask <question>    Query AI Career & Architecture Advisor",
        },
        {
          type: "out",
          text: "  skills [filter]   Query 5x5 capability matrix (cloud|cyber|aiops|infra)",
        },
        {
          type: "out",
          text: "  research          List peer-reviewed Zenodo DOI papers",
        },
        {
          type: "out",
          text: "  certs             Show verified industry credentials",
        },
        {
          type: "out",
          text: "  ctf               Inspect intercepted Base64 cyber puzzle",
        },
        {
          type: "out",
          text: "  unlock <flag>     Submit decoded CTF flag for clearance badge",
        },
        {
          type: "out",
          text: "  resume            Open Executive Dossier & printable summary",
        },
        {
          type: "warn",
          text: "  defcon            Initiate DEFCON 1 perimeter lockdown drill",
        },
        {
          type: "out",
          text: "  clear / exit      Clear terminal or close console (Esc)",
        },
      ]);
      return;
    }

    if (cmdLower === "whoami") {
      pushLines([
        { type: "success", text: "SUBJECT: Mustaquim Ahmad" },
        {
          type: "out",
          text: "ROLE   : Information Technology Officer · Omnicare Diagnostic Ltd.",
        },
        {
          type: "out",
          text: "TENURE : 9+ Years Enterprise IT, Cybersecurity & AIOps (Since Jan 2016)",
        },
        {
          type: "out",
          text: "ASSETS : 500+ Managed Endpoints · 99.9% Dual-WAN Uptime SLA",
        },
        {
          type: "out",
          text: "COMMS  : mustaquimmahmad@gmail.com | github.com/mustaquim-ms",
        },
      ]);
      return;
    }

    if (cmdLower === "status") {
      pushLines([
        {
          type: "accent",
          text: `ACTIVE DEPLOYMENTS TRACKED: ${PROJECTS_DATA.length}`,
        },
        ...PROJECTS_DATA.map((p) => ({
          type: "out" as const,
          text: `  [${p.index}] ${p.title} -> ${p.metrics?.[0]?.label ?? "Status"}: ${p.metrics?.[0]?.value ?? "OPERATIONAL"}`,
        })),
        {
          type: "success",
          text: "PERIMETER INTEGRITY: 100% NOMINAL · ENTRA CONDITIONAL ACCESS ENFORCED",
        },
      ]);
      return;
    }

    if (cmdLower === "scan" && rest[0] === "--mesh") {
      pushLines([
        { type: "accent", text: "INITIATING ZERO-TRUST MESH SWEEP..." },
        {
          type: "out",
          text: "  [OK] Edge-Gateway-01 (Dual-WAN Multi-ISP)   latency=1.1ms  uptime=99.9%",
        },
        {
          type: "out",
          text: "  [OK] Entra-IAM-Fabric (500+ Assets)        mfa=HARDWARE   intune=SYNCED",
        },
        {
          type: "out",
          text: "  [OK] Clinical-HMS-DB (HMS / EMR / POS)     backup=AUTOMATED  audit=PASS",
        },
        {
          type: "out",
          text: "  [OK] SSH-Sentinel & OctaGuard Daemons      threats=0    firewall=LOCKED",
        },
        {
          type: "success",
          text: "SWEEP COMPLETE: 0 unpatched critical vectors detected.",
        },
      ]);
      return;
    }

    if (cmdLower === "ask") {
      if (!arg) {
        pushLines([
          {
            type: "warn",
            text: "Usage: ask <your question about Mustaquim Ahmad>",
          },
        ]);
        return;
      }

      pushLines([
        { type: "accent", text: "[AI ADVISOR] Querying verified dossier..." },
      ]);
      void (async () => {
        try {
          const response = await fetch("/api/advisor", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question: arg, mode: "qa" }),
          });
          const data = (await response.json()) as {
            answer?: string;
            error?: string;
          };
          if (!response.ok) {
            pushLines([
              {
                type: "warn",
                text: `[AI ADVISOR ERROR] ${data.error || "Request failed."}`,
              },
            ]);
            return;
          }
          pushLines([
            { type: "success", text: "[AI ADVISOR RESPONSE]" },
            { type: "out", text: data.answer || "No response returned." },
          ]);
        } catch {
          pushLines([
            {
              type: "warn",
              text: "[AI ADVISOR ERROR] Network failure contacting /api/advisor.",
            },
          ]);
        }
      })();
      return;
    }

    if (cmdLower === "skills") {
      const catArg = rest[0] || "";
      const filtered = catArg
        ? SKILLS_DATA.filter((s) => s.category.toLowerCase().includes(catArg))
        : SKILLS_DATA.slice(0, 10);

      if (filtered.length === 0) {
        pushLines([
          {
            type: "warn",
            text: `No skills matched filter "${catArg}". Try: cloud, cyber, aiops, infra.`,
          },
        ]);
      } else {
        pushLines([
          {
            type: "accent",
            text: `CAPABILITY MATRIX (${catArg ? catArg.toUpperCase() : "TOP 10"}):`,
          },
          ...filtered.map((s) => ({
            type: "out" as const,
            text: `  ${s.name.padEnd(24, " ")} ${String(s.percentage).padStart(3, " ")}%  [${s.category}]`,
          })),
        ]);
      }
      return;
    }

    if (cmdLower === "research") {
      pushLines([
        { type: "accent", text: "PEER-REVIEWED ZENODO PUBLICATIONS:" },
        ...RESEARCH_DATA.map((r) => ({
          type: "out" as const,
          text: `  • ${r.title} (DOI: ${r.doi})`,
        })),
      ]);
      return;
    }

    if (cmdLower === "certs") {
      pushLines([
        { type: "accent", text: "VERIFIED CREDENTIALS:" },
        ...CERTIFICATIONS_DATA.map((c) => ({
          type: "out" as const,
          text: `  [${c.year || "VERIFIED"}] ${c.issuer.padEnd(18, " ")} ${c.title} (${c.credentialId})`,
        })),
      ]);
      return;
    }

    if (cmdLower === "ctf") {
      pushLines([
        { type: "accent", text: "--- INTERCEPTED TELEMETRY PAYLOAD ---" },
        { type: "out", text: `PAYLOAD (Base64): ${CTF_BASE64}` },
        {
          type: "out",
          text: "HINT: Decode the Base64 token above, then run: unlock <decoded_flag>",
        },
        ...(ctfSolved
          ? [
              {
                type: "success" as const,
                text: "STATUS: CHALLENGE ALREADY SOLVED IN THIS SESSION.",
              },
            ]
          : []),
      ]);
      return;
    }

    if (cmdLower === "unlock") {
      if (arg === CTF_FLAG || arg.toLowerCase() === "override") {
        setCtfSolved(true);
        soundFx.playUnlockSuccess();
        confetti({
          particleCount: 110,
          spread: 80,
          origin: { y: 0.6 },
          colors: ["#7ed957", "#00F0FF", "#ffb423"],
        });
        pushLines([
          {
            type: "success",
            text: "CRYPTOGRAPHIC FLAG VERIFIED: ROOT-READ CLEARANCE GRANTED!",
          },
          { type: "accent", text: `VERIFIED TOKEN: ${CTF_FLAG}` },
          {
            type: "out",
            text: "Welcome to the inner architecture tier, Operator.",
          },
        ]);
      } else {
        soundFx.playTick(220, 0.08);
        pushLines([
          {
            type: "warn",
            text: 'INVALID FLAG TOKEN. Run "ctf" to inspect the encoded payload.',
          },
        ]);
      }
      return;
    }

    if (cmdLower === "resume") {
      onClose();
      onOpenResume();
      return;
    }

    if (cmdLower === "defcon") {
      onClose();
      onTriggerDefcon();
      return;
    }

    pushLines([
      {
        type: "warn",
        text: `Command not recognized: "${trimmed}". Type "help" to list valid commands.`,
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (history.length > 0) {
        const nextIdx = Math.min(historyIdx + 1, history.length - 1);
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(history[nextIdx]);
      } else {
        setHistoryIdx(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const val = input.trim().toLowerCase();
      if (!val) return;
      const match = AVAILABLE_COMMANDS.find((c) => c.startsWith(val));
      if (match) setInput(match);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#010308]/92"
      role="dialog"
      aria-modal="true"
      aria-label="NOC Operations Terminal"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <div
        className="w-full max-w-4xl h-[78vh] max-h-[680px] bg-[#040711] border border-[#00F0FF]/45 rounded-2xl shadow-[0_0_80px_rgba(0,240,255,0.2)] flex flex-col overflow-hidden font-mono"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Terminal Chrome Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 bg-[#080d1a] border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0">
              <span className="w-2.5 h-2.5 rounded-full bg-[#FF003C]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffb423]/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#7ed957]/80" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-200 truncate">
              <Terminal className="w-3.5 h-3.5 text-[#00F0FF] shrink-0" />
              <span className="font-bold tracking-wider uppercase truncate">
                NOC-SENTINEL // INTERACTIVE CLI
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {ctfSolved && (
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold px-2.5 py-1 rounded-md bg-[#7ed957]/15 text-[#7ed957] border border-[#7ed957]/40 whitespace-nowrap">
                <Sparkles className="w-3 h-3" />
                <span>CTF VERIFIED</span>
              </span>
            )}
            <span className="hidden sm:inline-flex items-center gap-1 text-[10px] text-slate-400">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7ed957]" />
              <span>Ctrl+K / Esc</span>
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close terminal"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Command Chips */}
        <div className="flex flex-wrap items-center gap-2 px-5 py-2.5 bg-[#060b16] border-b border-white/5 text-[11px]">
          <span className="text-slate-500 uppercase tracking-wider mr-1">
            Quick Run:
          </span>
          {[
            "help",
            "whoami",
            "status",
            "scan --mesh",
            "ask Summarize Zero-Trust architecture",
            "research",
            "ctf",
            "resume",
          ].map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => {
                executeCommand(cmd);
                inputRef.current?.focus();
              }}
              className="px-2.5 py-1 rounded bg-white/5 hover:bg-[#00F0FF]/15 text-slate-300 hover:text-[#00F0FF] border border-white/10 hover:border-[#00F0FF]/40 transition-colors cursor-pointer whitespace-nowrap"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Terminal Output Stream */}
        <div
          className="flex-1 overflow-y-auto p-5 space-y-1.5 text-xs sm:text-[13px] leading-relaxed"
          data-lenis-prevent
          onClick={() => inputRef.current?.focus()}
        >
          {logs.map((line) => {
            const colorClass =
              line.type === "cmd"
                ? "text-white font-bold pt-2"
                : line.type === "success"
                  ? "text-[#7ed957]"
                  : line.type === "warn"
                    ? "text-[#FF4500]"
                    : line.type === "accent"
                      ? "text-[#00F0FF] font-semibold"
                      : "text-slate-300";

            return (
              <pre
                key={line.id}
                className={`whitespace-pre-wrap break-words font-mono ${colorClass}`}
              >
                {line.text}
              </pre>
            );
          })}
          <div ref={scrollEndRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-3 px-5 py-3.5 bg-[#070c18] border-t border-white/10"
        >
          <span className="text-[#7ed957] font-bold text-xs sm:text-sm shrink-0">
            ops@mustaquim:~$
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="enter command (Tab to autocomplete, ArrowUp for history)..."
            className="flex-1 bg-transparent border-none text-white text-xs sm:text-sm outline-none placeholder:text-slate-600"
            autoComplete="off"
            spellCheck={false}
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-[#7ed957]/15 text-[#7ed957] border border-[#7ed957]/30 hover:bg-[#7ed957] hover:text-black text-[11px] font-bold uppercase cursor-pointer transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Run</span>
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </form>
      </div>
    </div>
  );
};
