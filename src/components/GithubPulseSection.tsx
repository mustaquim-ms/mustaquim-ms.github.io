import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, GitFork, Github, Star, RefreshCw } from "lucide-react";
import { soundFx } from "../utils/audio";

interface GithubProfileSummary {
  login: string;
  name: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  updated_at: string;
}

interface GithubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  html_url: string;
  updated_at: string;
}

interface GithubTelemetryPayload {
  source: "live" | "cached" | "snapshot";
  fetchedAt: string;
  profile: GithubProfileSummary;
  repos: GithubRepoSummary[];
}

export const GithubPulseSection: React.FC = () => {
  const [data, setData] = useState<GithubTelemetryPayload | null>(null);
  const [loading, setLoading] = useState(true);

  const loadPulse = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/github");
      if (res.ok) {
        const json = (await res.json()) as GithubTelemetryPayload;
        setData(json);
      }
    } catch {
      // Fail gracefully without interrupting portfolio flow
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPulse();
  }, []);

  if (!data && loading) {
    return (
      <section className="py-12 px-6 max-w-7xl mx-auto">
        <div className="rounded-3xl border border-white/[0.08] bg-[#060a14]/70 p-8 text-xs font-mono text-slate-400">
          Syncing engineering repository telemetry for @mustaquim-ms...
        </div>
      </section>
    );
  }

  if (!data) return null;

  const sourceLabel =
    data.source === "live"
      ? "Live GitHub Sync"
      : data.source === "cached"
        ? "Cached GitHub Sync"
        : "Verified Repository Snapshot";

  return (
    <section
      aria-label="GitHub Engineering Pulse"
      className="py-16 px-6 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-white/[0.09] bg-[#050914]/85 p-6 sm:p-8"
      >
        {/* Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-white/[0.08] pb-6 mb-6">
          <div className="flex items-start gap-4">
            <div className="w-11 h-11 rounded-2xl bg-[#6ee7b7]/12 border border-[#6ee7b7]/30 flex items-center justify-center shrink-0">
              <Github className="w-5 h-5 text-[#6ee7b7]" />
            </div>
            <div>
              <div className="text-xs font-mono text-[#e5c17a]">
                Open-Source &amp; Infrastructure Code · {sourceLabel}
              </div>
              <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                GitHub Engineering Pulse{" "}
                <span className="font-mono text-sm font-normal text-slate-400">
                  @{data.profile.login}
                </span>
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 tabular-nums">
            <div>
              <div className="text-xl font-extrabold text-white">
                {data.profile.public_repos}
              </div>
              <div className="text-[11px] text-slate-400">Public Repos</div>
            </div>
            <div>
              <div className="text-xl font-extrabold text-[#6ee7b7]">
                {data.profile.followers}
              </div>
              <div className="text-[11px] text-slate-400">Followers</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTick(950, 0.02);
                  void loadPulse();
                }}
                disabled={loading}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                title="Refresh GitHub telemetry"
                aria-label="Refresh GitHub telemetry"
              >
                <RefreshCw
                  className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                />
              </button>
              <a
                href={data.profile.html_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundFx.playTick(1050, 0.025)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#6ee7b7]/12 hover:bg-[#6ee7b7]/20 border border-[#6ee7b7]/35 text-xs font-semibold text-[#6ee7b7] transition-colors whitespace-nowrap shrink-0 no-underline"
              >
                <span>View Profile</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Repository Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data.repos.slice(0, 6).map((repo) => (
            <a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundFx.playTick(1000, 0.02)}
              className="group p-4 rounded-2xl bg-[#03050a] border border-white/[0.08] hover:border-[#6ee7b7]/40 transition-all flex flex-col justify-between gap-3 no-underline"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-white group-hover:text-[#6ee7b7] transition-colors truncate">
                    {repo.name}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-[#6ee7b7] shrink-0" />
                </div>
                <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                  {repo.description ||
                    "Infrastructure automation & defensive security tooling."}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/[0.06] tabular-nums">
                <span className="text-[#e5c17a]">
                  {repo.language || "Code"}
                </span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3 text-slate-400" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3 text-slate-400" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};
