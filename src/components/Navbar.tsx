import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { soundFx } from "../utils/audio";

interface NavbarProps {
  isScrolled: boolean;
  onOpenBlogs: () => void;
  onOpenProducts: () => void;
  onOpenTerminal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  isScrolled,
  onOpenBlogs,
  onOpenProducts,
  onOpenTerminal,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);

  const navItems = [
    { label: "Capabilities", href: "#skills" },
    { label: "Deployments", href: "#projects" },
    { label: "Research", href: "#research" },
    { label: "Experience", href: "#experience" },
    { label: "Storefront", href: "/product.html" },
  ];

  return (
    <>
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled
            ? "top-4 w-auto px-4 py-2 rounded-full bg-[#070b14]/92 backdrop-blur-xl border border-[#6ee7b7]/40 shadow-[0_12px_36px_rgba(0,0,0,0.8)]"
            : "top-0 w-full px-6 py-5 bg-transparent"
        }`}
      >
        <div
          className={`flex items-center transition-all duration-300 ${
            isScrolled
              ? "justify-center gap-2.5"
              : "max-w-7xl mx-auto justify-between gap-8"
          }`}
        >
          {/* Zone 1: Brand Emblem (/assets/logo.png) + Name (expanded) or Initials Only (scrolled) */}
          <a
            href="#about"
            onClick={(e) => {
              soundFx.playTick(850, 0.02);
              if (isScrolled) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            title={
              isScrolled ? "Return to Top — Mustaquim Ahmad" : "Mustaquim Ahmad"
            }
            className="flex items-center gap-2.5 text-white hover:text-[#6ee7b7] transition-colors whitespace-nowrap shrink-0 no-underline group"
          >
            <span
              className={`relative flex items-center justify-center rounded-full overflow-hidden border transition-all duration-500 shrink-0 ${
                isScrolled
                  ? "w-8 h-8 border-[#6ee7b7]/70 shadow-[0_0_18px_rgba(110,231,183,0.35)] rotate-[360deg]"
                  : "w-8 h-8 border-white/15 bg-[#070b14]"
              }`}
            >
              {!logoFailed ? (
                <img
                  src="/assets/logo.png"
                  alt="Mustaquim Ahmad"
                  className="w-full h-full object-cover"
                  onError={() => setLogoFailed(true)}
                />
              ) : (
                <span className="font-mono text-xs font-extrabold text-[#6ee7b7]">
                  MA
                </span>
              )}
            </span>

            {isScrolled ? (
              <span className="font-mono text-sm font-extrabold tracking-widest text-white group-hover:text-[#6ee7b7] transition-colors">
                MA
              </span>
            ) : (
              <span className="text-lg font-extrabold tracking-tight text-white group-hover:text-[#6ee7b7] transition-colors">
                Mustaquim Ahmad
              </span>
            )}
          </a>

          {/* Zone 2: Clean Typography Nav Links (hidden when scrolled to initials badge) */}
          {!isScrolled && (
            <nav
              className="hidden md:flex items-center gap-7"
              aria-label="Primary Navigation"
            >
              {navItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => soundFx.playTick(1150, 0.01)}
                  className="relative py-1 text-sm font-medium text-slate-300 hover:text-white transition-colors whitespace-nowrap shrink-0 no-underline after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-px after:bg-[#6ee7b7] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {/* Zone 3: Primary Connect CTA & Mobile Toggle (hidden when scrolled to initials badge) */}
          {!isScrolled && (
            <div className="flex items-center gap-3 shrink-0">
              <a
                href="mailto:mustaquimmahmad@gmail.com"
                className="hidden sm:inline-flex btn-cyber py-2 px-5 text-xs"
                onClick={() => soundFx.playTick(1000, 0.025)}
              >
                Connect
              </a>

              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(!mobileMenuOpen);
                  soundFx.playTick(750, 0.02);
                }}
                className="md:hidden p-2 text-slate-200 hover:text-white cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Clean Fullscreen Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#03050a]/96 backdrop-blur-2xl flex flex-col justify-center items-center p-8 md:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-3 text-slate-300 hover:text-white cursor-pointer"
            aria-label="Close navigation menu"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex flex-col items-center gap-4 w-full max-w-xs text-center">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => {
                  setMobileMenuOpen(false);
                  soundFx.playTick(900, 0.02);
                }}
                className="w-full py-3 text-lg font-semibold text-slate-200 hover:text-[#6ee7b7] border-b border-white/[0.06] no-underline"
              >
                {item.label}
              </a>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBlogs();
              }}
              className="w-full py-3 text-lg font-semibold text-slate-300 hover:text-[#e5c17a] border-b border-white/[0.06] cursor-pointer"
            >
              Technical Insights
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProducts();
              }}
              className="w-full py-3 text-lg font-semibold text-slate-300 hover:text-[#6ee7b7] border-b border-white/[0.06] cursor-pointer"
            >
              Digital Assets
            </button>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTerminal();
              }}
              className="w-full py-3 text-lg font-semibold text-[#e5c17a] border-b border-white/[0.06] cursor-pointer"
            >
              NOC Terminal
            </button>

            <a
              href="mailto:mustaquimmahmad@gmail.com"
              className="btn-cyber w-full mt-4 justify-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Connect
            </a>
          </div>
        </div>
      )}
    </>
  );
};
