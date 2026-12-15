import React, { useEffect, useMemo, useState } from "react";
import { PortfolioQrSvg } from "./PortfolioQrSvg";
import {
  CAREER_DATA,
  CERTIFICATIONS_DATA,
  RESEARCH_DATA,
  SKILLS_DATA,
} from "../data/portfolioData";
import { soundFx } from "../utils/audio";
import {
  X,
  Printer,
  FileDown,
  Mail,
  Github,
  Linkedin,
  Globe,
  Award,
  BookOpen,
  Briefcase,
  Check,
  Copy,
} from "lucide-react";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TrackPreset = "All" | "Infrastructure" | "Cybersecurity" | "Cloud & AIOps";

const PORTFOLIO_URL = "https://mustaquim-ms.github.io/";

export const ResumeModal: React.FC<ResumeModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [preset, setPreset] = useState<TrackPreset>("All");
  const [copiedUrl, setCopiedUrl] = useState(false);

  const filteredSkills = useMemo(() => {
    if (preset === "All") return SKILLS_DATA;
    if (preset === "Infrastructure") {
      return SKILLS_DATA.filter((s) => s.category === "Infrastructure");
    }
    if (preset === "Cybersecurity") {
      return SKILLS_DATA.filter((s) => s.category === "Cybersecurity");
    }
    return SKILLS_DATA.filter(
      (s) => s.category === "Cloud" || s.category === "AIOps",
    );
  }, [preset]);
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#010308]/92 print:static print:bg-white print:p-0"
      role="dialog"
      aria-modal="true"
      aria-label="Executive Engineering Dossier"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#050914] border border-[#6ee7b7]/40 rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.95)] flex flex-col overflow-hidden print:max-h-none print:border-none print:shadow-none print:bg-white print:text-black"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-white/10 bg-[#080d1a] print:hidden">
          <div className="text-xs font-semibold tracking-wider text-[#6ee7b7]">
            Executive Engineering Dossier · Verified Summary
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="/assets/pdf/resume.pdf"
              download="Mustaquim_Ahmad_Resume.pdf"
              onClick={() => soundFx.playTick(1100, 0.03)}
              className="btn-cyber text-xs px-4 py-2 whitespace-nowrap shrink-0 no-underline"
            >
              <FileDown className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1100, 0.03);
                window.print();
              }}
              className="btn-cyber alt text-xs px-4 py-2 whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={() => {
                soundFx.playTick(700, 0.02);
                onClose();
              }}
              className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close dossier"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Role Preset Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-3 border-b border-white/[0.06] bg-[#060b16] print:hidden">
          <div className="text-[11px] font-mono text-slate-400">
            Focus Dossier Track:
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                "All",
                "Infrastructure",
                "Cybersecurity",
                "Cloud & AIOps",
              ] as TrackPreset[]
            ).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setPreset(tab);
                  soundFx.playTick(920, 0.02);
                }}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  preset === tab
                    ? "bg-[#6ee7b7]/15 text-[#6ee7b7] border border-[#6ee7b7]/40"
                    : "bg-white/[0.03] text-slate-400 hover:text-white border border-white/[0.08]"
                }`}
              >
                {tab === "All" ? "All Tracks" : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Dossier Body */}
        <div
          className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 font-mono text-left"
          data-lenis-prevent
        >
          {/* Candidate Header + QR Verification */}
          <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight print:text-black">
                MUSTAQUIM AHMAD
              </h2>
              <div className="text-sm text-[#7ed957] font-bold mt-1 print:text-emerald-700">
                Information Technology Officer · Cyber Operations & AIOps
                Strategist
              </div>
              <p className="text-xs text-slate-400 mt-3 max-w-2xl leading-relaxed print:text-slate-700">
                9+ years (since Jan 2016) managing 500+ enterprise IT assets,
                dual-WAN 99.9% uptime networks, clinical HMS/EMR systems, Azure
                AD &amp; Intune fleets, and AIOps anomaly pipelines.
              </p>
            </div>

            <div className="flex flex-wrap sm:flex-nowrap items-center gap-5 shrink-0">
              <div className="flex flex-col gap-1.5 text-xs text-slate-300 print:text-slate-800">
                <a
                  href="mailto:mustaquimmahmad@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-[#7ed957]"
                >
                  <Mail className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>mustaquimmahmad@gmail.com</span>
                </a>
                <a
                  href="https://github.com/mustaquim-ms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#7ed957]"
                >
                  <Github className="w-3.5 h-3.5 text-[#7ed957]" />
                  <span>github.com/mustaquim-ms</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/mustaquimahmad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#7ed957]"
                >
                  <Linkedin className="w-3.5 h-3.5 text-[#00F0FF]" />
                  <span>linkedin.com/in/mustaquimahmad</span>
                </a>
                <a
                  href="https://medium.com/@mustaquim"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#7ed957]"
                >
                  <Globe className="w-3.5 h-3.5 text-[#ffb423]" />
                  <span>medium.com/@mustaquim</span>
                </a>
              </div>

              <div className="p-2.5 rounded-2xl bg-white flex flex-col items-center gap-1.5 shrink-0">
                <PortfolioQrSvg
                  value={PORTFOLIO_URL}
                  size={74}
                  bgColor="#ffffff"
                  fgColor="#03050a"
                />
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.clipboard.writeText(PORTFOLIO_URL);
                      setCopiedUrl(true);
                      soundFx.playTick(1100, 0.02);
                      window.setTimeout(() => setCopiedUrl(false), 1800);
                    } catch {
                      // Ignore clipboard failures
                    }
                  }}
                  className="inline-flex items-center gap-1 text-[10px] font-bold text-[#03050a] hover:text-emerald-700 cursor-pointer print:hidden"
                  title="Copy verified portfolio URL"
                >
                  {copiedUrl ? (
                    <Check className="w-3 h-3 text-emerald-700" />
                  ) : (
                    <Copy className="w-3 h-3" />
                  )}
                  <span>{copiedUrl ? "Copied" : "Copy URL"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Core Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Network Availability", value: "99.9%" },
              { label: "Managed IT Assets", value: "500+ Nodes" },
              { label: "SLA Resolution Rate", value: "95%" },
              { label: "Zenodo DOIs", value: "3 Published" },
            ].map((m) => (
              <div
                key={m.label}
                className="p-3.5 rounded-xl bg-[#02040A] border border-white/10 print:border-slate-300 print:bg-slate-50"
              >
                <div className="text-[10px] uppercase tracking-wider text-slate-400">
                  {m.label}
                </div>
                <div className="text-lg font-black text-white mt-1 print:text-black">
                  {m.value}
                </div>
              </div>
            ))}
          </div>

          {/* Experience Summary */}
          <div>
            <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#00F0FF] font-bold mb-4">
              <Briefcase className="w-4 h-4" />
              <span>Operational Experience</span>
            </div>
            <div className="space-y-4">
              {CAREER_DATA.map((role) => (
                <div
                  key={role.id}
                  className="p-4 rounded-2xl bg-[#02040A] border border-white/10 print:border-slate-300 print:bg-white"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-sm sm:text-base font-bold text-white print:text-black">
                      {role.role}
                    </h3>
                    <span className="text-xs text-[#7ed957] font-bold">
                      {role.period}
                    </span>
                  </div>
                  <div className="text-xs text-[#ffb423] mb-2">
                    {role.company}
                  </div>
                  <ul className="space-y-1 text-xs text-slate-300 list-disc pl-4 print:text-slate-700">
                    {role.responsibilities.slice(0, 3).map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Research & Certs Two-Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#ffb423] font-bold mb-3">
                <BookOpen className="w-4 h-4" />
                <span>Zenodo Research DOIs</span>
              </div>
              <div className="space-y-2.5">
                {RESEARCH_DATA.map((paper) => (
                  <a
                    key={paper.id}
                    href={paper.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 rounded-xl bg-[#02040A] border border-white/10 hover:border-[#ffb423]/50 transition-colors print:border-slate-300"
                  >
                    <div className="text-xs font-bold text-white print:text-black">
                      {paper.title}
                    </div>
                    <div className="text-[11px] text-[#ffb423] mt-1">
                      DOI: {paper.doi}
                    </div>
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#7ed957] font-bold mb-3">
                <Award className="w-4 h-4" />
                <span>Verified Certifications</span>
              </div>
              <div className="space-y-2.5">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <div
                    key={cert.id}
                    className="p-3 rounded-xl bg-[#02040A] border border-white/10 flex items-center justify-between gap-2 print:border-slate-300"
                  >
                    <div>
                      <div className="text-xs font-bold text-white print:text-black">
                        {cert.title}
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {cert.issuer} · {cert.credentialId}
                      </div>
                    </div>
                    {cert.year && (
                      <span className="text-[11px] font-bold text-[#7ed957] shrink-0">
                        {cert.year}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Core Stack Summary */}
          <div className="pt-4 border-t border-white/10">
            <div className="text-[11px] uppercase tracking-widest text-slate-400 mb-3">
              Core Engineering Competencies ({filteredSkills.length}{" "}
              {preset === "All" ? "Verified Domains" : `${preset} Domains`})
            </div>
            <div className="flex flex-wrap gap-1.5">
              {filteredSkills.map((skill) => (
                <span
                  key={skill.id}
                  className="px-2.5 py-1 rounded text-[11px] bg-white/5 text-slate-300 border border-white/10 print:border-slate-300 print:text-black"
                >
                  {skill.name} ({skill.percentage}%)
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
