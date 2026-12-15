import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { soundFx } from '../utils/audio';
import { ExternalLink, ShieldCheck, ZoomIn, X } from 'lucide-react';
import { CertificationItem } from '../types/portfolio';

export const CertificationsSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [previewCert, setPreviewCert] = useState<CertificationItem | null>(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [previewCert]);

  return (
    <section id="certifications" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.08] pb-8">
        <div>
          <div className="text-sm font-medium text-[#e5c17a] mb-2">
            Verified Credentials
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
            Professional{' '}
            <span className="font-serif italic font-normal text-[#6ee7b7]">
              Certifications
            </span>
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md leading-relaxed">
          Industry-authenticated specializations across Google Cybersecurity,
          IT Support, Data Analysis, MikroTik MTCNA, IBM, and CompTIA.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTIFICATIONS_DATA.map((cert, idx) => {
          const imgFailed = failedImages[cert.id];

          return (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: (idx % 3) * 0.06 }}
              className="group flex flex-col justify-between p-6 rounded-2xl bg-[#070b14] border border-white/[0.08] hover:border-[#6ee7b7]/50 hover:-translate-y-1 transition-all duration-300"
            >
              {/* Certificate Visual Preview (/assets/images/certs/1.jpg..6.jpg with seal fallback) */}
              <div className="relative h-44 w-full mb-5 rounded-xl overflow-hidden bg-[#03060d] border border-white/[0.06] flex items-center justify-center">
                {!imgFailed ? (
                  <>
                    <img
                      src={cert.image}
                      alt={cert.title}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [cert.id]: true }))
                      }
                    />
                    <button
                      type="button"
                      onClick={() => {
                        soundFx.playTick(1100, 0.02);
                        setPreviewCert(cert);
                      }}
                      className="absolute bottom-3 right-3 p-2 rounded-full bg-[#03050a]/90 text-white border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      aria-label={`Inspect ${cert.title}`}
                      title="Inspect Certificate"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col justify-between p-4 relative overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-20 pointer-events-none"
                      style={{
                        backgroundImage: `radial-gradient(circle at 85% 20%, ${cert.accentColor}44, transparent 58%)`,
                      }}
                    />
                    <div className="flex items-center justify-between relative z-10">
                      <span className="text-xs font-medium text-slate-400">
                        {cert.issuer} · {cert.year}
                      </span>
                      <ShieldCheck
                        className="w-5 h-5"
                        style={{ color: cert.accentColor }}
                      />
                    </div>
                    <div className="relative z-10 my-auto">
                      <div
                        className="text-xs font-bold mb-1"
                        style={{ color: cert.accentColor }}
                      >
                        {cert.badgeTag}
                      </div>
                      <div className="font-mono text-xs text-slate-400 truncate">
                        {cert.credentialCode}
                      </div>
                    </div>
                    <div className="relative z-10 text-[11px] font-mono text-slate-500 border-t border-white/[0.06] pt-2">
                      Issuer Authenticated
                    </div>
                  </div>
                )}
              </div>

              <div>
                <div className="text-xs text-slate-400 mb-1.5">
                  {cert.issuer} · {cert.year} · {cert.badgeTag}
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-[#6ee7b7] transition-colors leading-snug mb-5 text-balance">
                  {cert.title}
                </h3>
              </div>

              <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs gap-2">
                <span className="font-mono text-slate-400 truncate">
                  {cert.credentialCode}
                </span>
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundFx.playTick(1150, 0.02)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#6ee7b7] hover:text-white transition-colors whitespace-nowrap shrink-0 no-underline"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Lightbox Preview Modal when clicking zoom on loaded cert photo */}
      {previewCert && (
        <div
          className="fixed inset-0 z-50 bg-[#03050a]/94 flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewCert(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#070b14] border border-white/15 rounded-3xl p-4 sm:p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div>
                <div className="text-xs text-[#e5c17a]">{previewCert.issuer} · {previewCert.year}</div>
                <h4 className="text-lg font-bold text-white">{previewCert.title}</h4>
              </div>
              <button
                type="button"
                onClick={() => setPreviewCert(null)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/15 text-slate-300 hover:text-white cursor-pointer"
                aria-label="Close certificate preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={previewCert.image}
              alt={previewCert.title}
              className="w-full max-h-[75vh] object-contain rounded-xl bg-[#03050a]"
            />
          </div>
        </div>
      )}
    </section>
  );
};
