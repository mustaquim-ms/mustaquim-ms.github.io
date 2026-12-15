import React, { useEffect, useState } from 'react';
import { soundFx } from '../utils/audio';

interface ChapterItem {
  id: string;
  index: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'about', index: '01', label: 'Core' },
  { id: 'skills', index: '02', label: 'Capabilities' },
  { id: 'projects', index: '03', label: 'Deployments' },
  { id: 'research', index: '04', label: 'Research' },
  { id: 'mesh', index: '05', label: 'Defense Mesh' },
  { id: 'experience', index: '06', label: 'Career' },
  { id: 'certifications', index: '07', label: 'Credentials' },
];

export const ChapterRail: React.FC = () => {
  const [activeId, setActiveId] = useState<string>('about');

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.3, 0.6],
      },
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Portfolio sections"
      className="hidden 2xl:flex fixed left-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-3"
    >
      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;
        return (
          <a
            key={ch.id}
            href={`#${ch.id}`}
            onClick={() => soundFx.playTick(1040, 0.015)}
            className="group flex items-center gap-2.5 no-underline py-0.5"
            aria-current={isActive ? 'location' : undefined}
          >
            <span
              className={`h-[1.5px] transition-all duration-300 ${
                isActive
                  ? 'w-7 bg-[#6ee7b7]'
                  : 'w-3 bg-white/25 group-hover:w-5 group-hover:bg-white/60'
              }`}
            />
            <span
              className={`font-mono text-[11px] transition-all duration-200 whitespace-nowrap ${
                isActive
                  ? 'text-[#6ee7b7] opacity-100 font-semibold'
                  : 'text-slate-400 opacity-0 group-hover:opacity-100'
              }`}
            >
              {ch.index} · {ch.label}
            </span>
          </a>
        );
      })}
    </nav>
  );
};
