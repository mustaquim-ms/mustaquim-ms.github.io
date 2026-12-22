import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import { CyberPreloader } from './components/CyberPreloader';
import { InteractiveBackground } from './components/InteractiveBackground';
import { Navbar } from './components/Navbar';
import { HeaderHero } from './components/HeaderHero';
import { SkillsSection } from './components/SkillsSection';
import { DeploymentsSection } from './components/DeploymentsSection';
import { ResearchSection } from './components/ResearchSection';
import { DefenseGlobe3D } from './components/DefenseGlobe3D';
import { TopologySimulator } from './components/TopologySimulator';
import { GithubPulseSection } from './components/GithubPulseSection';
import { ExperienceSection } from './components/ExperienceSection';
import { CertificationsSection } from './components/CertificationsSection';
import { Footer } from './components/Footer';
import { FixedUtilities } from './components/FixedUtilities';
import { DefconOverlay } from './components/DefconOverlay';
import { ProductsBlogsModal } from './components/ProductsBlogsModal';
import { NocTerminalModal } from './components/NocTerminalModal';
import { ResumeModal } from './components/ResumeModal';
import { AdvisorModal } from './components/AdvisorModal';
import { ContactModal } from './components/ContactModal';
import { ShortcutsModal } from './components/ShortcutsModal';
import { SpiralCanvas } from './components/SpiralCanvas';
import { ChapterRail } from './components/ChapterRail';
import { calculateScrollProgress } from './utils/math';

export default function App() {
  const isAutoStart = typeof window !== 'undefined' && window.location.search.includes('autostart=1');
  const [loading, setLoading] = useState(!isAutoStart);

  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Interactive Modals & Emergency Protocols
  const [isDefcon, setIsDefcon] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isAdvisorOpen, setIsAdvisorOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [meshTab, setMeshTab] = useState<'globe' | 'simulator'>('globe');
  const [modalState, setModalState] = useState<{ isOpen: boolean; tab: 'products' | 'blogs' }>({
    isOpen: false,
    tab: 'products',
  });

  // Smooth scrolling via Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // Scroll tracking & progress bar
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);
      setIsScrolled(y > 140);

      const totalH = document.documentElement.scrollHeight;
      const winH = window.innerHeight;
      setScrollProgress(calculateScrollProgress(y, totalH, winH));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Ctrl+K / Cmd+K (Operations CLI) & '?' (Shortcuts Guide)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        return;
      }

      const target = e.target as HTMLElement | null;
      const isTyping =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);

      if (e.key === '?' && !e.ctrlKey && !e.metaKey && !e.altKey && !isTyping) {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div
      className={`min-h-screen bg-[#03050a] text-[#F8FAFC] relative selection:bg-[#6ee7b7] selection:text-[#03050a] ${
        isDefcon ? 'defcon-active' : ''
      }`}
    >
      {/* Preloader */}
      {loading && <CyberPreloader onComplete={() => setLoading(false)} />}

      {/* Top Scroll Progress Line */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-gradient-to-r from-[#6ee7b7] via-[#e5c17a] to-[#38bdf8] z-[99999] transition-all duration-75"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Interactive Ambient Volumetric Canvases */}
      <InteractiveBackground isDefcon={isDefcon} />
      <SpiralCanvas isDefcon={isDefcon} />

      {/* Clean 3-Zone Editorial Navbar */}
      <Navbar
        isScrolled={isScrolled}
        onOpenBlogs={() => setModalState({ isOpen: true, tab: 'blogs' })}
        onOpenProducts={() => setModalState({ isOpen: true, tab: 'products' })}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Content Sections */}
      <main className="relative z-10">
        {/* 1. Split Hero with 3D Quantum Rubik's Cube */}
        <HeaderHero
          scrollY={scrollY}
          onOpenProducts={() => setModalState({ isOpen: true, tab: 'products' })}
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenTerminal={() => setIsTerminalOpen(true)}
          onOpenAdvisor={() => setIsAdvisorOpen(true)}
        />

        {/* 2. Core Capabilities & Kinetic Tech Stack */}
        <SkillsSection />

        {/* 3. Featured Deployments (Editorial Sticky Showcase) */}
        <DeploymentsSection />

        {/* Live GitHub Engineering Telemetry Strip */}
        <GithubPulseSection />

        {/* 4. Published Research (Peer-Reviewed Zenodo DOIs) */}
        <ResearchSection />

        {/* 5. Active Defense Mesh (3D WebGL Sentinel Globe & Failover Simulator) */}
        <section id="mesh" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
            <div>
              <div className="text-sm font-medium text-[#e5c17a] mb-2">
                Autonomous Infrastructure Sentinel
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                Active Defense{' '}
                <span className="font-serif italic font-normal text-[#6ee7b7]">
                  Mesh
                </span>
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="inline-flex items-center p-1 rounded-xl bg-[#070b14] border border-white/10 self-start">
                <button
                  type="button"
                  onClick={() => setMeshTab('globe')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    meshTab === 'globe'
                      ? 'bg-[#6ee7b7]/15 text-[#6ee7b7] border border-[#6ee7b7]/35'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  3D Geodesic Globe
                </button>
                <button
                  type="button"
                  onClick={() => setMeshTab('simulator')}
                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    meshTab === 'simulator'
                      ? 'bg-[#e5c17a]/15 text-[#e5c17a] border border-[#e5c17a]/35'
                      : 'text-slate-400 hover:text-white border border-transparent'
                  }`}
                >
                  Failover &amp; Threat Simulator
                </button>
              </div>
            </div>
          </div>

          {meshTab === 'globe' ? (
            <DefenseGlobe3D isDefcon={isDefcon} />
          ) : (
            <TopologySimulator isDefcon={isDefcon} />
          )}
        </section>

        {/* 6. Career Progression (Editorial Monograph Timeline) */}
        <ExperienceSection />

        {/* 7. Verified Professional Certifications */}
        <CertificationsSection />
      </main>

      {/* 8. Footer with Glitch Signature */}
      <Footer
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />

      {/* Discreet Desktop Chapter Navigator */}
      <ChapterRail />

      {/* Floating Command Dock */}
      <FixedUtilities
        isScrolled={isScrolled}
        onTriggerDefcon={() => setIsDefcon(true)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
      />

      {/* DEFCON 1 Emergency Lockdown Terminal Overlay */}
      <DefconOverlay
        isActive={isDefcon}
        onDeactivate={() => setIsDefcon(false)}
      />

      {/* Products & Technical Insights Modal */}
      <ProductsBlogsModal
        isOpen={modalState.isOpen}
        initialTab={modalState.tab}
        onClose={() => setModalState((prev) => ({ ...prev, isOpen: false }))}
      />

      {/* Interactive NOC Operations CLI Modal */}
      <NocTerminalModal
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
        onTriggerDefcon={() => setIsDefcon(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      {/* Printable Executive Dossier Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* AI Career & Architecture Advisor Modal */}
      <AdvisorModal
        isOpen={isAdvisorOpen}
        onClose={() => setIsAdvisorOpen(false)}
      />

      {/* Consultation & Project Brief Drawer */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      {/* Keyboard Shortcuts Guide Modal */}
      <ShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
        onOpenTerminal={() => setIsTerminalOpen(true)}
        onOpenAdvisor={() => setIsAdvisorOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
      />
    </div>
  );
}
