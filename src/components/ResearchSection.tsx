import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { RESEARCH_DATA } from '../data/portfolioData';
import { soundFx } from '../utils/audio';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  FileCode2,
  Link2,
} from 'lucide-react';

export const ResearchSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      const match = hash.match(/^#research=([a-z0-9-]+)$/i);
      if (!match) return;
      const target = RESEARCH_DATA.find((p) => p.id === match[1]);
      if (!target) return;
      setExpandedId(target.id);
      setHighlightedId(target.id);
      window.setTimeout(() => {
        const el = document.getElementById(`research-${target.id}`);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 120);
      window.setTimeout(() => {
        setHighlightedId((prev) => (prev === target.id ? null : prev));
      }, 3200);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      soundFx.playChime(880, 0.08);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 2200);
    } catch {
      // Clipboard blocked in restricted sandbox
    }
  };

  return (
    <section id="research" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 border-b border-white/[0.08] pb-8">
        <div>
          <div className="text-sm font-medium text-[#e5c17a] mb-2">
            Academic &amp; Scientific Publications
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Published{' '}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Research
            </span>
          </h2>
        </div>
        <div className="text-sm text-slate-400">
          Archived with permanent peer-reviewed Zenodo DOIs
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
        {RESEARCH_DATA.map((paper, idx) => {
          const isExpanded = expandedId === paper.id;
          const isHighlighted = highlightedId === paper.id;
          const doiCopied = copiedKey === `${paper.id}-doi`;
          const bibtexCopied = copiedKey === `${paper.id}-bib`;
          const linkCopied = copiedKey === `${paper.id}-link`;
          const shareUrl =
            typeof window !== 'undefined'
              ? `${window.location.origin}${window.location.pathname}#research=${paper.id}`
              : `#research=${paper.id}`;

          return (
            <motion.article
              key={paper.id}
              id={`research-${paper.id}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.07 }}
              className={`group scroll-mt-28 flex flex-col justify-between p-7 rounded-2xl bg-[#070b14] border transition-all duration-300 ${
                isHighlighted
                  ? 'border-[#6ee7b7] shadow-[0_0_32px_rgba(110,231,183,0.18)]'
                  : 'border-white/[0.08] hover:border-[#6ee7b7]/50'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="text-xs font-medium text-[#e5c17a]">
                    0{idx + 1} · {paper.badge}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`${paper.id}-link`, shareUrl)}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-400 hover:text-[#6ee7b7] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    title="Copy direct link to this paper"
                    aria-label={`Copy share link for ${paper.title}`}
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#6ee7b7]" />
                        <span className="text-[#6ee7b7]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Link2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white group-hover:text-[#6ee7b7] transition-colors leading-snug mb-3 text-balance">
                  {paper.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed mb-5">
                  {paper.description}
                </p>

                {/* Expandable Key Findings & BibTeX Drawer */}
                {paper.keyFindings && paper.keyFindings.length > 0 && (
                  <div className="mb-5">
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playTick(1050, 0.02);
                        setExpandedId(isExpanded ? null : paper.id);
                      }}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-white transition-colors cursor-pointer"
                    >
                      <span>{isExpanded ? 'Hide Findings' : 'Preview Findings'}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 text-[#6ee7b7] transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.2 }}
                        className="mt-3 pt-3 border-t border-white/[0.07] space-y-2"
                      >
                        {paper.keyFindings.map((finding) => (
                          <div
                            key={finding}
                            className="text-xs text-slate-300 leading-relaxed flex items-start gap-2"
                          >
                            <span className="text-[#6ee7b7] mt-0.5">—</span>
                            <span>{finding}</span>
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-white/[0.08] space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        `${paper.id}-doi`,
                        paper.doi.replace(/^DOI:\s*/i, ''),
                      )
                    }
                    className="inline-flex items-center gap-1.5 font-mono text-slate-400 hover:text-white transition-colors truncate cursor-pointer"
                    title="Copy DOI string"
                  >
                    {doiCopied ? (
                      <Check className="w-3.5 h-3.5 text-[#6ee7b7] shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                    )}
                    <span className="truncate">
                      {doiCopied
                        ? 'DOI Copied'
                        : paper.doi.startsWith('DOI:')
                        ? paper.doi
                        : `DOI: ${paper.doi}`}
                    </span>
                  </button>

                  {paper.bibtex && (
                    <button
                      type="button"
                      onClick={() => handleCopy(`${paper.id}-bib`, paper.bibtex!)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-[#e5c17a] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      title="Copy BibTeX citation"
                    >
                      {bibtexCopied ? (
                        <Check className="w-3.5 h-3.5 text-[#6ee7b7]" />
                      ) : (
                        <FileCode2 className="w-3.5 h-3.5" />
                      )}
                      <span>{bibtexCopied ? 'BibTeX Copied' : 'BibTeX'}</span>
                    </button>
                  )}
                </div>

                <a
                  href={paper.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6ee7b7] hover:text-white transition-colors whitespace-nowrap no-underline"
                  onClick={() => soundFx.playTick(1200, 0.025)}
                >
                  <span>Read Full Paper on Zenodo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
};
