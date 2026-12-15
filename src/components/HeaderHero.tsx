import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import {
  ArrowRight,
  Bot,
  FileDown,
  FileText,
  Package,
  Terminal,
} from "lucide-react";
import { soundFx } from "../utils/audio";
import { RubiksCube3D } from "./RubiksCube3D";

interface HeaderHeroProps {
  scrollY: number;
  onOpenProducts: () => void;
  onOpenResume: () => void;
  onOpenTerminal: () => void;
  onOpenAdvisor: () => void;
}

function useCountUp(target: number, decimals = 0, durationMs = 1100): number {
  const [value, setValue] = useState<number>(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      const factor = Math.pow(10, decimals);
      setValue(Math.round(target * eased * factor) / factor);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, decimals, durationMs]);

  return value;
}

export const HeaderHero: React.FC<HeaderHeroProps> = ({
  scrollY,
  onOpenProducts,
  onOpenResume,
  onOpenTerminal,
  onOpenAdvisor,
}) => {
  const endpointsCount = useCountUp(500, 0, 1050);
  const uptimeVal = useCountUp(99.9, 1, 1200);
  const slaResolution = useCountUp(95, 0, 1000);
  const doiCount = useCountUp(3, 0, 800);

  return (
    <section
      id="about"
      className="relative min-h-[92vh] pt-36 pb-16 px-6 max-w-7xl mx-auto flex flex-col justify-center"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Clean Unboxed Editorial Typography */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start"
        >
          <div className="text-sm font-medium tracking-wide text-[#e5c17a] mb-5">
            Information Technology Officer · Cyber Operations · AIOps
            Engineering
          </div>

          <h1
            className="font-extrabold tracking-tight leading-[1.06] mb-6 text-white max-w-2xl text-balance"
            style={{ fontSize: "clamp(2.45rem, 4.6vw, 4.15rem)" }}
          >
            Architecting{" "}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Resilient
            </span>
            , <br className="hidden sm:block" />
            Autonomous Systems.
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl mb-9">
            9+ years combining Zero-Trust identity governance, predictive AIOps
            telemetry, and fault-tolerant enterprise networks that keep critical
            clinical and corporate operations running without interruption.
          </p>

          {/* Clean Action Hierarchy */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <a
              href="#projects"
              className="btn-cyber"
              onClick={() => soundFx.playTick(1000, 0.03)}
            >
              <span>View Deployments</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1050, 0.03);
                onOpenProducts();
              }}
              className="btn-cyber alt"
            >
              <Package className="w-4 h-4 text-[#e5c17a]" />
              <span>Digital Storefront</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-sm text-slate-400">
            <a
              href="/assets/pdf/resume.pdf"
              download="Mustaquim_Ahmad_Resume.pdf"
              onClick={() => soundFx.playTick(980, 0.025)}
              className="inline-flex items-center gap-2 hover:text-[#6ee7b7] transition-colors whitespace-nowrap shrink-0 no-underline"
            >
              <FileDown className="w-4 h-4 text-[#6ee7b7]" />
              <span>Download Resume PDF</span>
            </a>

            <span className="text-slate-700" aria-hidden="true">
              /
            </span>

            <button
              type="button"
              onClick={() => {
                soundFx.playTick(950, 0.02);
                onOpenResume();
              }}
              className="inline-flex items-center gap-2 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-slate-300" />
              <span>Executive Dossier</span>
            </button>

            <span className="text-slate-700" aria-hidden="true">
              /
            </span>

            <button
              type="button"
              onClick={() => {
                soundFx.playTick(900, 0.02);
                onOpenTerminal();
              }}
              className="inline-flex items-center gap-2 hover:text-[#e5c17a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Terminal className="w-4 h-4 text-[#e5c17a]" />
              <span>NOC Terminal (Ctrl+K)</span>
            </button>

            <span className="text-slate-700" aria-hidden="true">
              /
            </span>

            <button
              type="button"
              onClick={() => {
                soundFx.playTick(1040, 0.02);
                onOpenAdvisor();
              }}
              className="inline-flex items-center gap-2 hover:text-[#6ee7b7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Bot className="w-4 h-4 text-[#6ee7b7]" />
              <span>Ask AI Advisor</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: 3D Interactive Core with Luminous Ambient Halo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
          className="lg:col-span-5 flex justify-center items-center relative"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-6 rounded-full bg-radial from-[#6ee7b7]/14 via-[#e5c17a]/6 to-transparent blur-3xl"
          />
          <div className="relative z-10 w-full flex justify-center">
            <RubiksCube3D scrollY={scrollY} />
          </div>
        </motion.div>
      </div>

      {/* Full-Width Open Architectural Proof Strip */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.16 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-8 w-full pt-10 mt-14 border-t border-white/10 tabular-nums"
      >
        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {endpointsCount}+
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Managed Corporate IT Assets
          </div>
        </div>

        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#6ee7b7] tracking-tight">
            {uptimeVal.toFixed(1)}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Multi-ISP Dual-WAN Uptime
          </div>
        </div>

        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-[#e5c17a] tracking-tight">
            {slaResolution}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Enterprise SLA Incident Resolution
          </div>
        </div>

        <div>
          <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            {doiCount} DOIs
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Peer-Reviewed Zenodo Research
          </div>
        </div>
      </motion.div>
    </section>
  );
};
