import React from "react";
import { motion } from "motion/react";
import { soundFx } from "../utils/audio";
import {
  Linkedin,
  Github,
  Mail,
  Globe,
  ArrowUpRight,
  Terminal,
} from "lucide-react";

interface FooterProps {
  onOpenTerminal?: () => void;
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenTerminal,
  onOpenContact,
}) => {
  return (
    <footer
      id="contact"
      className="pt-24 pb-12 px-6 max-w-7xl mx-auto border-t border-white/[0.08] mt-16 relative overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col md:flex-row md:items-end justify-between gap-10 mb-20 relative z-10"
      >
        <div>
          <h3 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-5">
            Start a{" "}
            <span className="text-[#6ee7b7] font-serif italic font-normal">
              Conversation.
            </span>
          </h3>
          <p className="text-slate-400 text-sm sm:text-base max-w-md mb-8 leading-relaxed">
            Available for mission-critical IT infrastructure engineering,
            Zero-Trust cybersecurity architecture, and AIOps consultancy.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            {onOpenContact ? (
              <button
                type="button"
                className="btn-cyber"
                onClick={() => {
                  soundFx.playTick(1100, 0.03);
                  onOpenContact();
                }}
              >
                <span>Reach Out Directly</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            ) : (
              <a
                href="mailto:mustaquimmahmad@gmail.com"
                className="btn-cyber"
                onClick={() => soundFx.playTick(1100, 0.03)}
              >
                <span>Reach Out Directly</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            {onOpenTerminal && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playTick(1000, 0.03);
                  onOpenTerminal();
                }}
                className="btn-cyber alt"
              >
                <Terminal className="w-4 h-4 text-[#e5c17a]" />
                <span>Open NOC CLI</span>
              </button>
            )}
          </div>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-3.5">
          <a
            href="https://www.linkedin.com/in/mustaquimahmad/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-[#070b14] border border-white/10 hover:border-[#6ee7b7] hover:text-[#6ee7b7] text-slate-300 flex items-center justify-center transition-all hover:-translate-y-1"
            title="LinkedIn Profile"
            aria-label="LinkedIn Profile"
            onClick={() => soundFx.playTick(1000, 0.02)}
          >
            <Linkedin className="w-4 h-4" />
          </a>

          <a
            href="https://github.com/mustaquim-ms"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-[#070b14] border border-white/10 hover:border-[#6ee7b7] hover:text-[#6ee7b7] text-slate-300 flex items-center justify-center transition-all hover:-translate-y-1"
            title="GitHub Repositories"
            aria-label="GitHub Repositories"
            onClick={() => soundFx.playTick(1000, 0.02)}
          >
            <Github className="w-4 h-4" />
          </a>

          <a
            href="https://medium.com/@mustaquim"
            target="_blank"
            rel="noopener noreferrer"
            className="w-11 h-11 rounded-full bg-[#070b14] border border-white/10 hover:border-[#e5c17a] hover:text-[#e5c17a] text-slate-300 flex items-center justify-center transition-all hover:-translate-y-1"
            title="Medium Publications"
            aria-label="Medium Publications"
            onClick={() => soundFx.playTick(1000, 0.02)}
          >
            <Globe className="w-4 h-4" />
          </a>

          <a
            href="mailto:mustaquimmahmad@gmail.com"
            className="w-11 h-11 rounded-full bg-[#070b14] border border-white/10 hover:border-white hover:text-white text-slate-300 flex items-center justify-center transition-all hover:-translate-y-1"
            title="Send Email"
            aria-label="Send Email"
            onClick={() => soundFx.playTick(1000, 0.02)}
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>
      </motion.div>

      {/* Giant Signature Wordmark */}
      <div className="w-full flex justify-center items-center overflow-hidden py-4 select-none">
        <div
          className="giant-glitch-name"
          onMouseEnter={() => soundFx.playChime(780, 0.16)}
        >
          MUSTAQUIM
        </div>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-2">
        <div>
          © {new Date().getFullYear()} Mustaquim Ahmad. All rights reserved.
        </div>
        <div>
          <a
            href="/product.html"
            className="hover:text-slate-300 transition-colors no-underline"
          >
            Digital Storefront
          </a>
          <span className="mx-2">·</span>
          <span>Press Ctrl+K for Operations CLI</span>
        </div>
      </div>
    </footer>
  );
};
