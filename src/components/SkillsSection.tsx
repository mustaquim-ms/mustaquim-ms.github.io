import React, { useMemo, useState } from "react";
import { motion } from "motion/react";
import { SKILLS_DATA } from "../data/portfolioData";
import { SkillCategory, SkillItem } from "../types/portfolio";
import { soundFx } from "../utils/audio";
import {
  Laptop,
  Cloud,
  Network,
  Settings,
  Shield,
  Terminal,
  Server,
  Activity,
  Database,
  Cpu,
  Code,
  Fingerprint,
  FileCode,
  Workflow,
  Crosshair,
  Lock,
  HardDrive,
  Archive,
  ShieldAlert,
  PhoneCall,
  Tv,
  Eye,
  Wrench,
  Search,
  ClipboardCheck,
  LayoutGrid,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const iconMap: Record<
  string,
  React.FC<{ className?: string; style?: React.CSSProperties }>
> = {
  Laptop,
  Cloud,
  Network,
  Settings,
  Shield,
  Terminal,
  Server,
  Activity,
  Database,
  Cpu,
  Code,
  Fingerprint,
  FileCode,
  Workflow,
  Crosshair,
  Lock,
  HardDrive,
  Archive,
  ShieldAlert,
  PhoneCall,
  Tv,
  Eye,
  Wrench,
  Search,
  ClipboardCheck,
};

type TechItem = {
  name: string;
  role: string;
  icon: string;
  fallback: string;
};

const INFRA_CLOUD_STACK: TechItem[] = [
  {
    name: "Microsoft Entra ID",
    role: "Identity",
    icon: "microsoftentra",
    fallback: "ID",
  },
  {
    name: "Microsoft Intune",
    role: "Endpoint MDM",
    icon: "microsoftintune",
    fallback: "IN",
  },
  {
    name: "Azure Cloud",
    role: "Hybrid Infra",
    icon: "microsoftazure",
    fallback: "AZ",
  },
  { name: "Windows Server", role: "AD / GPO", icon: "windows", fallback: "WS" },
  { name: "MikroTik", role: "Dual-WAN HA", icon: "mikrotik", fallback: "MT" },
  { name: "Cisco Meraki", role: "SD-WAN", icon: "cisco", fallback: "CS" },
  { name: "pfSense", role: "Firewall", icon: "pfsense", fallback: "PF" },
  {
    name: "Wireshark",
    role: "Packet Trace",
    icon: "wireshark",
    fallback: "WS",
  },
  { name: "Nmap", role: "Port Audit", icon: "nmap", fallback: "NM" },
  { name: "PRTG", role: "Telemetry", icon: "paessler", fallback: "PR" },
  { name: "Proxmox VE", role: "Hypervisor", icon: "proxmox", fallback: "PX" },
  { name: "VMware ESXi", role: "Clusters", icon: "vmware", fallback: "VM" },
  { name: "Linux", role: "Core OS", icon: "linux", fallback: "LX" },
  { name: "Kali Linux", role: "SecOps", icon: "kalilinux", fallback: "KL" },
  {
    name: "Microsoft 365",
    role: "Enterprise",
    icon: "microsoft365",
    fallback: "M365",
  },
];

const AUTOMATION_DEV_STACK: TechItem[] = [
  { name: "Python", role: "AIOps / ML", icon: "python", fallback: "PY" },
  {
    name: "PowerShell",
    role: "Self-Healing",
    icon: "powershell",
    fallback: "PS",
  },
  { name: "Bash", role: "Daemons", icon: "gnubash", fallback: "SH" },
  { name: "Docker", role: "Containers", icon: "docker", fallback: "DK" },
  { name: "ServiceNow", role: "ITIL v4", icon: "servicenow", fallback: "SN" },
  { name: "PostgreSQL", role: "SQL HA", icon: "postgresql", fallback: "PG" },
  { name: "MySQL", role: "Clinical DB", icon: "mysql", fallback: "MY" },
  { name: "Nginx", role: "Reverse Proxy", icon: "nginx", fallback: "NG" },
  { name: "Power BI", role: "SLA Analytics", icon: "powerbi", fallback: "BI" },
  {
    name: "TypeScript",
    role: "Architecture",
    icon: "typescript",
    fallback: "TS",
  },
  { name: "React", role: "WebGL UI", icon: "react", fallback: "RE" },
  { name: "Next.js", role: "Full Stack", icon: "nextdotjs", fallback: "NX" },
  { name: "FastAPI", role: "Services", icon: "fastapi", fallback: "FA" },
  {
    name: "Tailwind CSS",
    role: "Design Sys",
    icon: "tailwindcss",
    fallback: "TW",
  },
  { name: "Git & GitHub", role: "CI / Ops", icon: "github", fallback: "GH" },
  { name: "GitLab", role: "Pipelines", icon: "gitlab", fallback: "GL" },
];

const TechRibbonItem: React.FC<{ item: TechItem }> = ({ item }) => (
  <div
    onMouseEnter={() => soundFx.playTick(1150, 0.01)}
    className="group flex items-center gap-3.5 rounded-2xl border border-white/[0.08] bg-[#070b14]/95 px-5 py-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6ee7b7]/45 hover:bg-[#0b1220] shrink-0"
  >
    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.04] border border-white/[0.06] p-2 shrink-0 transition-transform duration-200 group-hover:scale-105">
      <img
        src={`https://cdn.simpleicons.org/${item.icon}`}
        alt={`${item.name} icon`}
        loading="lazy"
        referrerPolicy="no-referrer"
        className="h-full w-full object-contain brightness-110"
        onError={(event) => {
          event.currentTarget.style.display = "none";
          const fallback = event.currentTarget
            .nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = "flex";
        }}
      />
      <span className="hidden h-full w-full items-center justify-center font-mono text-xs font-bold text-[#6ee7b7]">
        {item.fallback}
      </span>
    </div>

    <div className="min-w-0">
      <div className="text-sm font-semibold text-white whitespace-nowrap group-hover:text-[#6ee7b7] transition-colors">
        {item.name}
      </div>
      <div className="text-xs text-slate-400 whitespace-nowrap">
        {item.role}
      </div>
    </div>
  </div>
);

type PillarFilter = "Core Highlights" | SkillCategory;

const PILLAR_TABS: { id: PillarFilter; label: string; subtitle: string }[] = [
  {
    id: "Core Highlights",
    label: "Core Highlights",
    subtitle: "8 Signature Systems",
  },
  {
    id: "Infrastructure",
    label: "Infrastructure",
    subtitle: "Networks, HA & Systems",
  },
  {
    id: "Cybersecurity",
    label: "Cybersecurity",
    subtitle: "Zero-Trust & Perimeters",
  },
  { id: "Cloud", label: "Cloud & Web", subtitle: "Azure, Intune & Next.js" },
  { id: "AIOps", label: "AIOps ML", subtitle: "Predictive Telemetry" },
];

const HIGHLIGHT_IDS = new Set([
  "cloud-endpoint",
  "network-arch",
  "defensive-sec",
  "aiops-ml",
  "identity-mgmt",
  "healthcare-hms",
  "automation-scripting",
  "asset-governance",
]);

function getHighlightSkills(skills: SkillItem[]): SkillItem[] {
  const matched = skills.filter((s) => HIGHLIGHT_IDS.has(s.id));
  if (matched.length >= 6) return matched;

  // Fallback for any custom/legacy SKILLS_DATA IDs: balanced top 8 across domains
  const picked: SkillItem[] = [];
  const usedIds = new Set<string>();
  const domains: SkillCategory[] = [
    "Cloud",
    "Cybersecurity",
    "Infrastructure",
    "AIOps",
  ];

  for (let round = 0; round < 3 && picked.length < 8; round++) {
    for (const domain of domains) {
      if (picked.length >= 8) break;
      const candidate = skills
        .filter((s) => s.category === domain && !usedIds.has(s.id))
        .sort((a, b) => b.percentage - a.percentage)[0];
      if (candidate) {
        picked.push(candidate);
        usedIds.add(candidate.id);
      }
    }
  }

  for (const s of skills) {
    if (picked.length >= 8) break;
    if (!usedIds.has(s.id)) {
      picked.push(s);
      usedIds.add(s.id);
    }
  }

  return picked;
}

const CATEGORY_COLORS: Record<SkillCategory, string> = {
  Infrastructure: "#6ee7b7",
  Cybersecurity: "#38bdf8",
  AIOps: "#e5c17a",
  Cloud: "#a5b4fc",
};

export const SkillsSection: React.FC = () => {
  const highlightSkills = useMemo(() => getHighlightSkills(SKILLS_DATA), []);
  const [activePillar, setActivePillar] =
    useState<PillarFilter>("Core Highlights");
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    () => highlightSkills[0]?.id ?? SKILLS_DATA[0]?.id ?? "",
  );
  const [showFullIndex, setShowFullIndex] = useState(false);

  const visibleSkills = useMemo(() => {
    if (activePillar === "Core Highlights") {
      return highlightSkills;
    }
    return SKILLS_DATA.filter((s) => s.category === activePillar);
  }, [activePillar, highlightSkills]);

  const activeIndex = useMemo(() => {
    const idx = visibleSkills.findIndex((s) => s.id === selectedSkillId);
    return idx >= 0 ? idx : 0;
  }, [visibleSkills, selectedSkillId]);

  const activeSkill: SkillItem = visibleSkills[activeIndex] ?? SKILLS_DATA[0];
  const activeColor = CATEGORY_COLORS[activeSkill.category];
  const ActiveIcon = iconMap[activeSkill.iconName] || Terminal;

  const handleSelectPillar = (pillar: PillarFilter) => {
    setActivePillar(pillar);
    const nextList =
      pillar === "Core Highlights"
        ? highlightSkills
        : SKILLS_DATA.filter((s) => s.category === pillar);
    if (nextList[0]) {
      setSelectedSkillId(nextList[0].id);
    }
    soundFx.playTick(1020, 0.02);
  };

  const handleStep = (dir: -1 | 1) => {
    if (visibleSkills.length === 0) return;
    const nextIdx =
      (activeIndex + dir + visibleSkills.length) % visibleSkills.length;
    setSelectedSkillId(visibleSkills[nextIdx].id);
    soundFx.playTick(dir > 0 ? 1140 : 940, 0.02);
  };

  // Concentric Orbital Ring coordinates for visibleSkills
  const orbitalNodes = useMemo(() => {
    const cx = 180;
    const cy = 180;
    const orbitR = 136;
    const count = Math.max(1, visibleSkills.length);

    return visibleSkills.map((skill, idx) => {
      const angle = (idx / count) * Math.PI * 2 - Math.PI / 2;
      return {
        skill,
        angle,
        x: cx + Math.cos(angle) * orbitR,
        y: cy + Math.sin(angle) * orbitR,
        innerX: cx + Math.cos(angle) * 86,
        innerY: cy + Math.sin(angle) * 86,
      };
    });
  }, [visibleSkills]);

  const activeNode = orbitalNodes[activeIndex] ?? orbitalNodes[0];
  const ringCircumference = 2 * Math.PI * 94;
  const ringOffset =
    ringCircumference - (activeSkill.percentage / 100) * ringCircumference;
  const allTechItems = [...INFRA_CLOUD_STACK, ...AUTOMATION_DEV_STACK];

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-7xl px-6 py-24 sm:py-28"
    >
      {/* Editorial Section Header */}
      <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end border-b border-white/[0.08] pb-8">
        <div>
          <div className="mb-2 text-sm font-medium text-[#e5c17a]">
            25 Disciplines · 4 Architecture Pillars
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl text-balance">
            Core{" "}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Capabilities
            </span>
          </h2>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-slate-400">
          Switch pillars below or rotate around the telemetry dial to inspect
          hands-on production depth across infrastructure, security, and AIOps.
        </p>
      </div>

      {/* Horizontal Architectural Pillar Selector Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-12">
        {PILLAR_TABS.map((tab) => {
          const isActive = activePillar === tab.id;
          const count =
            tab.id === "Core Highlights"
              ? highlightSkills.length
              : SKILLS_DATA.filter((s) => s.category === tab.id).length;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleSelectPillar(tab.id)}
              aria-pressed={isActive}
              className={`group text-left px-4 py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer ${
                isActive
                  ? "bg-[#0b1322] border-[#6ee7b7]/60 shadow-[0_8px_28px_rgba(110,231,183,0.08)]"
                  : "bg-[#070b14]/65 border-white/[0.07] hover:border-white/20 hover:bg-[#090f1d]"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <span
                  className={`text-xs font-bold whitespace-nowrap ${
                    isActive
                      ? "text-[#6ee7b7]"
                      : "text-slate-200 group-hover:text-white"
                  }`}
                >
                  {tab.label}
                </span>
                <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                  {count}
                </span>
              </div>
              <div className="text-[11px] text-slate-500 truncate">
                {tab.subtitle}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Sculpted Observatory Canvas — Zero Clutter, Single Viewport Height */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
        {/* Left Column: Concentric Orbital Telemetry Dial */}
        <div className="lg:col-span-5 flex items-center justify-center relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute w-72 h-72 rounded-full blur-[95px] opacity-20 transition-colors duration-500"
            style={{ backgroundColor: activeColor }}
          />

          <div className="relative w-full max-w-[360px] aspect-square flex items-center justify-center">
            <svg
              viewBox="0 0 360 360"
              className="w-full h-full select-none overflow-visible"
              aria-label="Interactive Capability Orbital Dial"
            >
              {/* Outer Dashed Orbit */}
              <circle
                cx="180"
                cy="180"
                r="136"
                fill="none"
                stroke="rgba(255,255,255,0.09)"
                strokeDasharray="4 6"
              />

              {/* Inner Precision Track */}
              <circle
                cx="180"
                cy="180"
                r="94"
                fill="rgba(7,11,20,0.65)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="6"
              />

              {/* Sweeping Mastery Arc */}
              <circle
                cx="180"
                cy="180"
                r="94"
                fill="none"
                stroke={activeColor}
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={ringCircumference}
                strokeDashoffset={ringOffset}
                transform="rotate(-90 180 180)"
                className="transition-all duration-500 ease-out"
              />

              {/* Precision Targeting Ray from Inner Ring to Active Orbital Node */}
              {activeNode && (
                <motion.line
                  x1={activeNode.innerX}
                  y1={activeNode.innerY}
                  x2={activeNode.x}
                  y2={activeNode.y}
                  stroke={activeColor}
                  strokeWidth="1.5"
                  strokeOpacity="0.65"
                  initial={false}
                  animate={{
                    x1: activeNode.innerX,
                    y1: activeNode.innerY,
                    x2: activeNode.x,
                    y2: activeNode.y,
                  }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                />
              )}

              {/* Interactive Orbital Node Pins */}
              {orbitalNodes.map((node) => {
                const isSelected = node.skill.id === activeSkill.id;
                const nodeColor = CATEGORY_COLORS[node.skill.category];

                return (
                  <g
                    key={node.skill.id}
                    className="cursor-pointer"
                    onClick={() => {
                      setSelectedSkillId(node.skill.id);
                      soundFx.playTick(1160, 0.02);
                    }}
                    onMouseEnter={() => {
                      setSelectedSkillId(node.skill.id);
                      soundFx.playTick(1040, 0.01);
                    }}
                  >
                    {/* Invisible generous hit target */}
                    <circle cx={node.x} cy={node.y} r="18" fill="transparent" />

                    {/* Outer halo on active node */}
                    {isSelected && (
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="14"
                        fill={nodeColor}
                        fillOpacity="0.16"
                        stroke={nodeColor}
                        strokeWidth="1"
                      />
                    )}

                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 6.5 : 4}
                      fill={isSelected ? nodeColor : "#64748b"}
                      stroke="#03050a"
                      strokeWidth="1.5"
                      className="transition-all duration-200"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Center Aperture Readout */}
            <motion.div
              key={activeSkill.id}
              initial={{ opacity: 0.35, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none px-14"
            >
              <ActiveIcon
                className="w-6 h-6 mb-1.5"
                style={{ color: activeColor }}
              />
              <div className="font-mono text-3xl sm:text-4xl font-extrabold text-white tabular-nums tracking-tight">
                {activeSkill.percentage}%
              </div>
              <div
                className="text-[11px] font-semibold mt-1"
                style={{ color: activeColor }}
              >
                {activeSkill.category}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Open Editorial Narrative + Clean Minimal Discipline Switcher */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          {/* Active Discipline Readout */}
          <motion.div
            key={activeSkill.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="pb-8 border-b border-white/[0.08]"
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="text-xs font-mono text-slate-400">
                <span style={{ color: activeColor }}>
                  {activeSkill.category}
                </span>
                <span className="mx-2 text-slate-600">·</span>
                <span>
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(visibleSkills.length).padStart(2, "0")}
                </span>
              </div>

              {/* Prev / Next Stepper */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  className="w-8 h-8 rounded-full border border-white/10 bg-[#070b14] hover:border-[#6ee7b7]/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous capability"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  className="w-8 h-8 rounded-full border border-white/10 bg-[#070b14] hover:border-[#6ee7b7]/50 text-slate-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next capability"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3 text-balance">
              {activeSkill.name}
            </h3>

            <p className="text-slate-300 text-base leading-relaxed max-w-2xl mb-4">
              {activeSkill.summary ||
                `Production engineering and operations execution across ${activeSkill.tags.join(", ")}.`}
            </p>

            <div className="text-xs font-medium text-slate-400">
              Core Scope:{" "}
              <span className="text-slate-200">
                {activeSkill.tags.join(" · ")}
              </span>
            </div>
          </motion.div>

          {/* Minimal, Breathable Discipline Selector (Zero Cluttered Bars or Ellipses) */}
          <div className="pt-6">
            <div className="text-xs text-slate-500 mb-3">
              Disciplines in {activePillar}
            </div>

            <div className="flex flex-wrap gap-2">
              {visibleSkills.map((skill) => {
                const isSelected = skill.id === activeSkill.id;
                const IconComp = iconMap[skill.iconName] || Terminal;
                const catColor = CATEGORY_COLORS[skill.category];

                return (
                  <button
                    key={skill.id}
                    type="button"
                    onClick={() => {
                      setSelectedSkillId(skill.id);
                      soundFx.playTick(1120, 0.016);
                    }}
                    onMouseEnter={() => {
                      setSelectedSkillId(skill.id);
                      soundFx.playTick(1040, 0.008);
                    }}
                    className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all duration-150 cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? "bg-[#0b1322] text-white border-[#6ee7b7]/60"
                        : "bg-[#070b14]/70 text-slate-400 border-white/[0.07] hover:text-white hover:border-white/20"
                    }`}
                  >
                    <IconComp
                      className="w-3.5 h-3.5 shrink-0"
                      style={{ color: isSelected ? catColor : "#64748b" }}
                    />
                    <span>{skill.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Redesigned "Integrated With My Tech Stack" Dual Kinetic Ribbon */}
      <div className="pt-14 border-t border-white/10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="text-sm font-medium text-[#6ee7b7] mb-2 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-[#e5c17a]" />
              <span>Technology Ecosystem</span>
            </div>
            <h3 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Integrated With My{" "}
              <span className="font-serif italic font-normal text-[#e5c17a]">
                Tech Stack
              </span>
            </h3>
            <p className="mt-2.5 max-w-2xl text-sm text-slate-400 leading-relaxed">
              Production platforms and engineering frameworks operating across
              perimeter defense, zero-touch device fleets, and AIOps automation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setShowFullIndex((prev) => !prev);
              soundFx.playTick(1000, 0.02);
            }}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full border border-white/15 bg-white/[0.03] hover:border-[#6ee7b7]/50 text-xs font-semibold text-slate-200 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#6ee7b7]" />
            <span>
              {showFullIndex
                ? "Switch to Kinetic Stream"
                : "Inspect Complete Index"}
            </span>
          </button>
        </div>

        {!showFullIndex ? (
          <div className="marquee-container space-y-4 overflow-hidden marquee-fade-mask py-2">
            <div className="marquee-track-left flex gap-4">
              {[...INFRA_CLOUD_STACK, ...INFRA_CLOUD_STACK].map((item, idx) => (
                <TechRibbonItem key={`t1-${item.name}-${idx}`} item={item} />
              ))}
            </div>

            <div className="marquee-track-right flex gap-4">
              {[...AUTOMATION_DEV_STACK, ...AUTOMATION_DEV_STACK].map(
                (item, idx) => (
                  <TechRibbonItem key={`t2-${item.name}-${idx}`} item={item} />
                ),
              )}
            </div>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5"
          >
            {allTechItems.map((item) => (
              <div
                key={item.name}
                onMouseEnter={() => soundFx.playTick(1150, 0.01)}
                className="flex items-center gap-3 rounded-xl border border-white/[0.08] bg-[#070b14]/90 p-3 hover:border-[#6ee7b7]/40 transition-colors"
              >
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/[0.04] p-1.5 shrink-0">
                  <img
                    src={`https://cdn.simpleicons.org/${item.icon}`}
                    alt={item.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      const fallback = event.currentTarget
                        .nextElementSibling as HTMLElement | null;
                      if (fallback) fallback.style.display = "flex";
                    }}
                  />
                  <span className="hidden h-full w-full items-center justify-center font-mono text-[10px] font-bold text-[#6ee7b7]">
                    {item.fallback}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">
                    {item.name}
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    {item.role}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};
