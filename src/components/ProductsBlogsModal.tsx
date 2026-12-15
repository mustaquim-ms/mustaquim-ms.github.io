import React, { useState, useEffect } from "react";
import { PRODUCTS_LIST, BLOG_POSTS } from "../data/portfolioData";
import { soundFx } from "../utils/audio";
import {
  X,
  Package,
  BookOpen,
  ExternalLink,
  ShieldCheck,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

interface ProductsBlogsModalProps {
  isOpen: boolean;
  initialTab?: "products" | "blogs";
  onClose: () => void;
}

export const ProductsBlogsModal: React.FC<ProductsBlogsModalProps> = ({
  isOpen,
  initialTab = "products",
  onClose,
}) => {
  const [tab, setTab] = useState<"products" | "blogs">(initialTab);

  // Sync active tab whenever the modal opens or initialTab prop changes
  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, isOpen]);

  // Escape key & scroll lock handling
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#010308]/92"
      role="dialog"
      aria-modal="true"
      aria-label="Products and Technical Insights"
      onClick={() => {
        soundFx.playTick(700, 0.02);
        onClose();
      }}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] bg-[#050914] border border-[#00F0FF]/30 rounded-3xl shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-5 border-b border-white/10 bg-[#080d1a]">
          <div className="flex items-center p-1 bg-[#010308] border border-white/10 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setTab("products");
                soundFx.playTick(1000, 0.02);
              }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                tab === "products"
                  ? "bg-[#7ed957] text-black shadow-md shadow-[#7ed957]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Package className="w-4 h-4 shrink-0" />
              <span>Engineered Products</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setTab("blogs");
                soundFx.playTick(1000, 0.02);
              }}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-bold uppercase rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                tab === "blogs"
                  ? "bg-[#00F0FF] text-black shadow-md shadow-[#00F0FF]/30"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Technical Insights</span>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/product.html"
              onClick={() => soundFx.playTick(1100, 0.03)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-mono font-bold uppercase bg-[#7ed957]/10 text-[#7ed957] border border-[#7ed957]/30 hover:bg-[#7ed957] hover:text-black transition-all whitespace-nowrap shrink-0"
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
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Content Area */}
        <div
          className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6"
          data-lenis-prevent
        >
          {tab === "products" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PRODUCTS_LIST.map((prod) => (
                <div
                  key={prod.id}
                  className="flex flex-col justify-between p-6 rounded-2xl bg-[#02040A] border border-white/10 hover:border-[#7ed957] transition-all duration-300"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3 gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#7ed957]/10 text-[#7ed957] border border-[#7ed957]/30 font-bold whitespace-nowrap">
                        {prod.status}
                      </span>
                      <ShieldCheck className="w-4 h-4 text-slate-500 shrink-0" />
                    </div>

                    <h4 className="text-lg font-bold font-mono text-white mb-1">
                      {prod.title}
                    </h4>
                    <div className="text-xs font-mono text-[#ffb423] mb-3">
                      {prod.tagline}
                    </div>

                    <p className="text-xs font-mono text-slate-400 leading-relaxed mb-4">
                      {prod.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {prod.tags.map((t) => (
                        <span
                          key={t}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {prod.url && prod.url !== "#" ? (
                    <a
                      href={prod.url}
                      target={
                        prod.url.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        prod.url.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      onClick={() => soundFx.playTick(1100, 0.03)}
                      className="btn-cyber w-full text-center justify-center text-xs whitespace-nowrap"
                    >
                      <span>
                        {prod.url === "/product.html"
                          ? "Open Storefront"
                          : "Explore Asset"}
                      </span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  ) : (
                    <div className="w-full text-center py-2 text-xs font-mono text-slate-500 border border-white/10 rounded-lg">
                      Internal Enterprise Tool
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {BLOG_POSTS.map((post) => (
                <article
                  key={post.id}
                  className="p-6 rounded-2xl bg-[#02040A] border border-white/10 hover:border-[#00F0FF] transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#00F0FF] mb-2">
                      <span>{post.category}</span>
                      <span>·</span>
                      <span className="text-slate-400">{post.date}</span>
                      <span>·</span>
                      <span className="text-slate-400">{post.readTime}</span>
                    </div>

                    <h4 className="text-lg font-bold font-mono text-white mb-2">
                      {post.title}
                    </h4>

                    <p className="text-xs font-mono text-slate-400 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>

                  {post.url && post.url !== "#" ? (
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
      </div>
    </div>
  );
};
