import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { PRODUCTS_LIST, BLOG_POSTS } from '../data/portfolioData';
import { ProductItem } from '../types/portfolio';
import { soundFx } from '../utils/audio';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ExternalLink,
  Layers,
  Package,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';

interface ProductsBlogsModalProps {
  isOpen: boolean;
  initialTab?: 'products' | 'blogs';
  onClose: () => void;
}

export const ProductsBlogsModal: React.FC<ProductsBlogsModalProps> = ({
  isOpen,
  initialTab = 'products',
  onClose,
}) => {
  const [tab, setTab] = useState<'products' | 'blogs'>(initialTab);
  const [imageStage, setImageStage] = useState<Record<string, 'primary' | 'fallback' | 'none'>>({});

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getProductSrc = (prod: ProductItem) => {
    const stage = imageStage[prod.id] ?? 'primary';
    if (stage === 'primary') return prod.image;
    if (stage === 'fallback') return prod.fallbackImage;
    return undefined;
  };

  const handleImageError = (prod: ProductItem) => {
    const current = imageStage[prod.id] ?? 'primary';
    setImageStage((prev) => ({
      ...prev,
      [prod.id]: current === 'primary' && prod.fallbackImage ? 'fallback' : 'none',
    }));
  };

  const flagship = PRODUCTS_LIST[0];
  const catalog = PRODUCTS_LIST.slice(1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#03050a]/92"
      role="dialog"
      aria-modal="true"
      aria-label="Products and Technical Insights"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl max-h-[90vh] bg-[#050914] border border-white/15 rounded-3xl shadow-[0_0_80px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-5 border-b border-white/[0.08] bg-[#070b14]">
          <div className="flex items-center p-1 bg-[#03050a] border border-white/10 rounded-full">
            <button
              type="button"
              onClick={() => {
                setTab('products');
                soundFx.playTick(1000, 0.02);
              }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                tab === 'products'
                  ? 'bg-[#6ee7b7] text-[#03050a]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Package className="w-3.5 h-3.5 shrink-0" />
              <span>Engineered Products ({PRODUCTS_LIST.length})</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTab('blogs');
                soundFx.playTick(1000, 0.02);
              }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                tab === 'blogs'
                  ? 'bg-[#e5c17a] text-[#03050a]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>Technical Insights ({BLOG_POSTS.length})</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/product.html"
              onClick={() => soundFx.playTick(1100, 0.03)}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#6ee7b7]/10 text-[#6ee7b7] border border-[#6ee7b7]/35 hover:bg-[#6ee7b7] hover:text-[#03050a] transition-all whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Full Storefront</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                soundFx.playTick(700, 0.02);
              }}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Showcase Body */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-8" data-lenis-prevent>
          {tab === 'products' ? (
            <>
              {/* Section Lead */}
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/[0.08] pb-6">
                <div>
                  <div className="text-xs font-medium text-[#e5c17a] mb-1.5">
                    Commercial Suites, Enterprise SaaS &amp; Operational Apps
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    Product{' '}
                    <span className="font-serif italic font-normal text-[#6ee7b7]">
                      Portfolio
                    </span>
                  </h3>
                </div>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
                  Battle-tested software shipped across clinical operations, endpoint
                  security, multi-campus education, and residential management.
                </p>
              </div>

              {/* Flagship Spotlight Hero Card */}
              {flagship && (
                <article className="group grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-[#070b14] border border-[#6ee7b7]/30 hover:border-[#6ee7b7]/60 transition-colors duration-300">
                  <div className="lg:col-span-6 relative min-h-[240px] sm:min-h-[300px] bg-[#03050a] overflow-hidden">
                    {getProductSrc(flagship) ? (
                      <img
                        src={getProductSrc(flagship)}
                        alt={flagship.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        onError={() => handleImageError(flagship)}
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#0b1325] to-[#03050a]">
                        <Layers className="w-12 h-12 text-[#6ee7b7] mb-3" />
                        <span className="text-sm font-bold text-white">{flagship.title}</span>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#070b14]/70 via-transparent to-transparent pointer-events-none" />
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-3">
                        <span className="inline-flex items-center gap-1 text-[#e5c17a]">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{flagship.tier || 'Flagship Suite'}</span>
                        </span>
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-[#6ee7b7]">{flagship.category}</span>
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-slate-300">{flagship.status}</span>
                      </div>

                      <h4 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white mb-2">
                        {flagship.title}
                      </h4>
                      <div className="text-sm font-medium text-[#e5c17a] mb-4">
                        {flagship.tagline}
                      </div>

                      <p className="text-sm text-slate-300 leading-relaxed mb-5">
                        {flagship.description}
                      </p>

                      {flagship.features && flagship.features.length > 0 && (
                        <ul className="space-y-2 mb-6">
                          {flagship.features.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#6ee7b7] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-white/[0.08]">
                      <div className="text-xs font-mono text-slate-400">
                        {flagship.tags.join(' · ')}
                      </div>

                      <div className="flex items-center gap-2.5">
                        {flagship.url && flagship.url !== '#' ? (
                          <a
                            href={flagship.url}
                            target={flagship.url.startsWith('http') ? '_blank' : undefined}
                            rel={flagship.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={() => soundFx.playTick(1100, 0.03)}
                            className="btn-cyber py-2.5 px-5 text-xs whitespace-nowrap"
                          >
                            <span>
                              {flagship.url === '/product.html'
                                ? 'Open Storefront'
                                : 'Launch Suite'}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <a
                            href="mailto:mustaquimmahmad@gmail.com?subject=Product%20Demo%20Request%20-%20OctaGuard"
                            className="btn-cyber py-2.5 px-5 text-xs whitespace-nowrap"
                          >
                            <span>Request Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </article>
              )}

              {/* Remaining Product Showcase Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {catalog.map((prod) => {
                  const src = getProductSrc(prod);
                  const isLive = prod.url && prod.url !== '#';

                  return (
                    <article
                      key={prod.id}
                      className="group flex flex-col justify-between rounded-2xl overflow-hidden bg-[#070b14] border border-white/[0.09] hover:border-[#6ee7b7]/45 transition-all duration-300"
                    >
                      <div>
                        {/* Visual Product Frame */}
                        <div className="relative h-44 bg-[#03050a] overflow-hidden border-b border-white/[0.06]">
                          {src ? (
                            <img
                              src={src}
                              alt={prod.title}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                              onError={() => handleImageError(prod)}
                            />
                          ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center p-5 bg-gradient-to-br from-[#0b1325] to-[#03050a]">
                              <Layers className="w-8 h-8 text-[#6ee7b7] mb-2" />
                              <span className="text-xs font-bold text-white">{prod.title}</span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/85 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-medium">
                            <span className="text-[#e5c17a]">{prod.category}</span>
                            <span className="font-mono text-[#6ee7b7]">{prod.status}</span>
                          </div>
                        </div>

                        <div className="p-5">
                          <div className="text-[11px] font-mono text-slate-400 mb-1.5">
                            {prod.tier || 'Production App'}
                          </div>
                          <h4 className="text-lg font-bold text-white group-hover:text-[#6ee7b7] transition-colors mb-1">
                            {prod.title}
                          </h4>
                          <div className="text-xs text-[#e5c17a] mb-3">{prod.tagline}</div>
                          <p className="text-xs text-slate-400 leading-relaxed mb-4">
                            {prod.description}
                          </p>

                          {prod.features && prod.features.length > 0 && (
                            <ul className="space-y-1.5 mb-4 pt-3 border-t border-white/[0.06]">
                              {prod.features.slice(0, 3).map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-start gap-2 text-[11px] text-slate-300 leading-snug"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#6ee7b7] shrink-0 mt-0.5" />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-3">
                        <span className="text-[11px] font-mono text-slate-500 truncate">
                          {prod.tags.slice(0, 2).join(' · ')}
                        </span>

                        {isLive ? (
                          <a
                            href={prod.url}
                            target={prod.url.startsWith('http') ? '_blank' : undefined}
                            rel={prod.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                            onClick={() => soundFx.playTick(1100, 0.03)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6ee7b7] hover:text-white transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>
                              {prod.url === '/product.html' ? 'Storefront' : 'Open Live SaaS'}
                            </span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        ) : (
                          <a
                            href={`mailto:mustaquimmahmad@gmail.com?subject=${encodeURIComponent(
                              `Demo Inquiry: ${prod.title}`,
                            )}`}
                            onClick={() => soundFx.playTick(1000, 0.02)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-[#e5c17a] transition-colors whitespace-nowrap shrink-0"
                          >
                            <span>Request Demo</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Mobile Storefront Link */}
              <div className="sm:hidden pt-2">
                <a
                  href="/product.html"
                  className="btn-cyber w-full justify-center py-3 text-xs"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Open Full Digital Storefront</span>
                </a>
              </div>
            </>
          ) : (
            <div className="space-y-4">
              {BLOG_POSTS.map((post, idx) => (
                <article
                  key={post.id}
                  className="p-6 rounded-2xl bg-[#070b14] border border-white/[0.09] hover:border-[#e5c17a]/45 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-5"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium mb-2">
                      <span className="font-mono text-[#6ee7b7]">0{idx + 1}</span>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-[#e5c17a]">{post.category}</span>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400">{post.date}</span>
                      <span className="text-slate-600" aria-hidden="true">
                        ·
                      </span>
                      <span className="text-slate-400">{post.readTime}</span>
                    </div>

                    <h4 className="text-lg font-bold text-white mb-2 text-balance">
                      {post.title}
                    </h4>

                    <p className="text-sm text-slate-400 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  {post.url && post.url !== '#' ? (
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-cyber alt shrink-0 flex items-center gap-2 text-xs whitespace-nowrap"
                      onClick={() => soundFx.playTick(1100, 0.02)}
                    >
                      <span>Read Article</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <span className="shrink-0 text-xs font-mono text-slate-400 px-3.5 py-2 rounded-full border border-white/10 whitespace-nowrap">
                      Publishing Soon
                    </span>
                  )}
                </article>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};
