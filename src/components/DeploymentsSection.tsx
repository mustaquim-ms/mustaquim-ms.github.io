import React, { useEffect, useMemo, useState } from "react";
import { motion } from "motion/react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { ProjectCategory, ProjectItem } from "../types/portfolio";
import { soundFx } from "../utils/audio";
import {
  CheckCircle2,
  ExternalLink,
  Github,
  Layers,
  Lock,
  Maximize2,
  X,
} from "lucide-react";

const FILTER_OPTIONS: ("All" | ProjectCategory)[] = [
  "All",
  "Cybersecurity",
  "Web & SaaS",
  "Systems & Net",
];

export const DeploymentsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All",
  );
  const [imageStage, setImageStage] = useState<
    Record<string, "primary" | "fallback" | "none">
  >({});
  const [inspectedProject, setInspectedProject] = useState<ProjectItem | null>(
    null,
  );

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? PROJECTS_DATA
        : PROJECTS_DATA.filter((p) => p.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (!inspectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setInspectedProject(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [inspectedProject]);

  const getActiveSrc = (project: ProjectItem) => {
    const stage = imageStage[project.id] ?? "primary";
    if (stage === "primary") return project.image;
    if (stage === "fallback") return project.fallbackImage;
    return undefined;
  };

  const handleImageError = (project: ProjectItem) => {
    const current = imageStage[project.id] ?? "primary";
    setImageStage((prev) => ({
      ...prev,
      [project.id]:
        current === "primary" && project.fallbackImage ? "fallback" : "none",
    }));
  };

  return (
    <section id="projects" className="py-24 px-6 max-w-7xl mx-auto">
      {/* Editorial Section Header + Interactive Filter Bar */}
      <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
        <div>
          <div className="text-sm font-medium text-[#e5c17a] mb-2">
            Production Architecture &amp; Systems ({PROJECTS_DATA.length} Case
            Studies)
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Featured{" "}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Deployments
            </span>
          </h2>
          <p className="mt-3 text-slate-400 text-sm max-w-xl leading-relaxed">
            Enterprise Zero-Trust identity fabrics, deterministic Dual-WAN high
            availability, and predictive clinical telemetry cores. Select any
            card to inspect its full architecture brief.
          </p>
        </div>

        {/* Clean Segmented Filter Tabs */}
        <div className="flex flex-wrap items-center gap-1 self-start rounded-full border border-white/10 bg-[#070b14] p-1 lg:self-auto">
          {FILTER_OPTIONS.map((category) => {
            const count =
              category === "All"
                ? PROJECTS_DATA.length
                : PROJECTS_DATA.filter((p) => p.category === category).length;

            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  soundFx.playTick(1000, 0.02);
                }}
                aria-pressed={activeCategory === category}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 ${
                  activeCategory === category
                    ? "bg-[#6ee7b7] text-[#03050a]"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                {category} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive 2-Column Editorial Deployment Showcase */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {filteredProjects.map((project, idx) => {
          const activeSrc = getActiveSrc(project);

          return (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.4,
                ease: [0.16, 1, 0.3, 1],
                delay: (idx % 2) * 0.06,
              }}
              className="group rounded-3xl p-6 sm:p-7 bg-[#070b14] border border-white/[0.09] flex flex-col justify-between transition-colors duration-300 hover:border-[#6ee7b7]/45"
            >
              <div>
                {/* Media Viewport (/assets/images/projects/1-8.jpg with fallback) */}
                <button
                  type="button"
                  onClick={() => {
                    soundFx.playTick(1080, 0.03);
                    setInspectedProject(project);
                  }}
                  className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden bg-[#04070f] mb-6 block text-left cursor-pointer border border-white/[0.06]"
                  aria-label={`Inspect ${project.title} architecture`}
                >
                  {activeSrc ? (
                    <img
                      src={activeSrc}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                      onError={() => handleImageError(project)}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0b1325] to-[#04070f]">
                      <Layers className="w-10 h-10 text-[#6ee7b7] mb-3" />
                      <span className="text-sm font-bold text-white">
                        {project.title}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-[#03050a]/80 via-[#03050a]/15 to-transparent pointer-events-none" />

                  <div className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#03050a]/90 text-xs font-semibold text-white border border-white/15 opacity-90 group-hover:opacity-100 group-hover:border-[#6ee7b7]/60 transition-all">
                    <Maximize2 className="w-3.5 h-3.5 text-[#6ee7b7]" />
                    <span>Inspect Brief</span>
                  </div>
                </button>

                {/* Clean Unboxed Metadata */}
                <div className="flex flex-wrap items-center gap-2.5 mb-2.5 text-xs font-medium">
                  <span className="font-mono text-[#6ee7b7]">
                    {project.index}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-[#e5c17a]">{project.category}</span>
                  <span className="text-slate-600" aria-hidden="true">
                    ·
                  </span>
                  <span className="text-slate-400 truncate max-w-[260px]">
                    {project.tags.slice(0, 3).join(" · ")}
                  </span>
                  {project.isPrivate && (
                    <>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="inline-flex items-center gap-1 text-slate-300">
                        <Lock className="w-3 h-3 text-[#e5c17a]" />
                        <span>NDA</span>
                      </span>
                    </>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white group-hover:text-[#6ee7b7] transition-colors mb-3 text-balance">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div>
                {project.metrics && project.metrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 pt-4 mb-5 border-t border-white/[0.08] tabular-nums">
                    {project.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-[11px] text-slate-400">
                          {m.label}
                        </div>
                        <div className="text-sm sm:text-base font-bold text-white mt-0.5 font-mono">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      soundFx.playTick(1100, 0.03);
                      setInspectedProject(project);
                    }}
                    className="btn-cyber py-2 px-4 text-xs"
                  >
                    <span>Architecture Brief</span>
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber alt py-2 px-4 text-xs"
                      onClick={() => soundFx.playTick(1050, 0.025)}
                    >
                      <span>Live / DOI</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber alt py-2 px-4 text-xs"
                      onClick={() => soundFx.playTick(1000, 0.02)}
                    >
                      <span>Source</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Case-Study Architecture Lightbox Drawer */}
      {inspectedProject && (
        <div
          className="fixed inset-0 z-50 bg-[#03050a]/92 flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="deployment-modal-title"
          onClick={() => setInspectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-4xl w-full bg-[#070b14] border border-white/15 rounded-3xl overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Visual Top Frame */}
            <div className="relative h-60 sm:h-80 w-full bg-[#03050a]">
              {getActiveSrc(inspectedProject) ? (
                <img
                  src={getActiveSrc(inspectedProject)}
                  alt={inspectedProject.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                  onError={() => handleImageError(inspectedProject)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#0b1325] to-[#04070f]">
                  <Layers className="w-12 h-12 text-[#6ee7b7] mb-3" />
                  <span className="text-base font-bold text-white">
                    {inspectedProject.title}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/25 to-transparent" />

              <button
                type="button"
                onClick={() => setInspectedProject(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-[#03050a]/90 text-slate-200 hover:text-white border border-white/15 cursor-pointer"
                aria-label="Close deployment case study"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Case Study Details */}
            <div className="p-6 sm:p-8 -mt-10 relative z-10">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium mb-2">
                <span className="font-mono text-[#6ee7b7]">
                  Case Study {inspectedProject.index}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#e5c17a]">
                  {inspectedProject.category}
                </span>
                <span className="text-slate-600" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-400">
                  {inspectedProject.tags.join(" · ")}
                </span>
              </div>

              <h3
                id="deployment-modal-title"
                className="text-2xl sm:text-3xl font-extrabold text-white mb-4 text-balance"
              >
                {inspectedProject.title}
              </h3>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
                {inspectedProject.description}
              </p>

              {inspectedProject.architectureHighlights &&
                inspectedProject.architectureHighlights.length > 0 && (
                  <div className="mb-6 pt-5 border-t border-white/[0.08]">
                    <div className="text-xs font-semibold text-[#e5c17a] mb-3">
                      Key Engineering Highlights
                    </div>
                    <ul className="space-y-2.5">
                      {inspectedProject.architectureHighlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-sm text-slate-300"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#6ee7b7] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

              {inspectedProject.metrics &&
                inspectedProject.metrics.length > 0 && (
                  <div className="grid grid-cols-3 gap-4 py-4 mb-6 border-y border-white/[0.08] tabular-nums">
                    {inspectedProject.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="text-xs text-slate-400">{m.label}</div>
                        <div className="text-lg font-bold text-white font-mono mt-0.5">
                          {m.value}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  {inspectedProject.liveUrl && (
                    <a
                      href={inspectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber py-2.5 px-5 text-xs"
                    >
                      <span>Open Architecture Record</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {inspectedProject.githubUrl && (
                    <a
                      href={inspectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber alt py-2.5 px-5 text-xs"
                    >
                      <span>View Repository</span>
                      <Github className="w-3.5 h-3.5" />
                    </a>
                  )}
                  {inspectedProject.isPrivate && (
                    <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                      <Lock className="w-3.5 h-3.5 text-[#e5c17a]" />
                      <span>Enterprise NDA Environment</span>
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setInspectedProject(null)}
                  className="text-xs font-semibold text-slate-400 hover:text-white cursor-pointer"
                >
                  Close (Esc)
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};
