import React, { useState } from "react";
import { motion } from "motion/react";
import { CAREER_DATA } from "../data/portfolioData";
import { CareerExperience } from "../types/portfolio";
import { JobDetailModal } from "./JobDetailModal";
import { soundFx } from "../utils/audio";
import { ArrowRight } from "lucide-react";

export const ExperienceSection: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<CareerExperience | null>(null);

  const handleOpenJob = (job: CareerExperience) => {
    soundFx.playChime(620, 0.15);
    setSelectedJob(job);
  };

  return (
    <section id="experience" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 border-b border-white/[0.08] pb-8">
        <div>
          <div className="text-sm font-medium text-[#e5c17a] mb-2">
            Operational Track Record
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Career{" "}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Progression
            </span>
          </h2>
        </div>
        <div className="text-sm text-slate-400">
          Select any role to inspect executed duties and environments
        </div>
      </div>

      <div className="divide-y divide-white/[0.08]">
        {CAREER_DATA.map((exp, idx) => (
          <motion.button
            type="button"
            key={exp.id}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.4,
              ease: [0.16, 1, 0.3, 1],
              delay: idx * 0.06,
            }}
            onClick={() => handleOpenJob(exp)}
            onMouseEnter={() => soundFx.playTick(920 + idx * 45, 0.012)}
            className="w-full text-left group py-8 px-4 sm:px-6 -mx-4 sm:-mx-6 rounded-2xl hover:bg-[#070b14]/85 transition-colors duration-200 cursor-pointer grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            {/* Period & Organization */}
            <div className="md:col-span-4">
              <div className="font-mono text-xs font-semibold text-[#6ee7b7] mb-1.5">
                {exp.period}
              </div>
              <div className="text-sm font-semibold text-[#e5c17a]">
                {exp.company}
              </div>
              {exp.location && (
                <div className="text-xs text-slate-500 mt-0.5">
                  {exp.location}
                </div>
              )}
            </div>

            {/* Role Summary */}
            <div className="md:col-span-8">
              <div className="flex items-start justify-between gap-4 mb-2">
                <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-[#6ee7b7] transition-colors">
                  {exp.role}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 group-hover:text-white shrink-0 mt-1.5 transition-transform group-hover:translate-x-1 whitespace-nowrap">
                  <span>Inspect Brief</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#6ee7b7]" />
                </span>
              </div>

              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-3">
                {exp.description}
              </p>

              <div className="text-xs text-slate-500">
                {exp.responsibilities.length} verified operational duties ·{" "}
                {(exp.techStack || []).slice(0, 4).join(" · ")}
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <JobDetailModal job={selectedJob} onClose={() => setSelectedJob(null)} />
    </section>
  );
};
