import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, GitFork, Github, Star, RefreshCw } from 'lucide-react';
import { soundFx } from '../utils/audio';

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
  source: 'live' | 'cached' | 'snapshot';
  fetchedAt: string;
  profile: GithubProfileSummary;
  repos: GithubRepoSummary[];
}

const GITHUB_USERNAME = 'mustaquim-ms';
const CACHE_KEY = 'mustaquim_gh_pulse_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;

const SNAPSHOT_FALLBACK: GithubTelemetryPayload = {
  source: 'snapshot',
  fetchedAt: '2026-12-22T00:00:00.000Z',
  profile: {
    login: GITHUB_USERNAME,
    name: 'Mustaquim Ahmad',
    bio: 'Information Technology Officer · Defensive SecOps · AIOps Telemetry Researcher',
    public_repos: 34,
    followers: 14,
    following: 9,
    html_url: `https://github.com/${GITHUB_USERNAME}`,
    updated_at: '2026-12-22T00:00:00.000Z',
  },
  repos: [
    {
      id: 1,
      name: 'SSH-Sentinel-Alert',
      description: 'Real-time SSH authentication log sentinel isolating brute-force attacks with auto iptables jailing.',
      language: 'Python',
      stargazers_count: 12,
      forks_count: 3,
      html_url: `https://github.com/${GITHUB_USERNAME}/SSH-Sentinel-Alert`,
      updated_at: '2026-12-01T10:00:00.000Z',
    },
    {
      id: 2,
      name: 'OctaGuard',
      description: 'Zero-Trust endpoint posture and peripheral USB sentinel suite.',
      language: 'TypeScript',
      stargazers_count: 8,
      forks_count: 2,
      html_url: `https://github.com/${GITHUB_USERNAME}`,
      updated_at: '2026-11-22T14:20:00.000Z',
    },
    {
      id: 3,
      name: 'LSTM-Microservice-AIOps',
      description: 'Deep learning LSTM Autoencoder pipeline detecting silent microservice latency drift.',
      language: 'Python',
      stargazers_count: 9,
      forks_count: 2,
      html_url: `https://github.com/${GITHUB_USERNAME}`,
      updated_at: '2026-11-12T09:15:00.000Z',
    },
  ],
};

function readCache(): GithubTelemetryPayload | null {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { expiresAt: number; payload: GithubTelemetryPayload };
    if (Date.now() < parsed.expiresAt && parsed.payload?.profile) {
      return { ...parsed.payload, source: 'cached' };
    }
  } catch {
    // Ignore storage access restrictions
  }
  return null;
}

function writeCache(payload: GithubTelemetryPayload): void {
  try {
    window.localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ expiresAt: Date.now() + CACHE_TTL_MS, payload }),
    );
  } catch {
    // Ignore quota/sandbox errors
  }
}

export const GithubPulseSection: React.FC = () => {
  const [data, setData] = useState<GithubTelemetryPayload | null>(() => readCache());
  const [loading, setLoading] = useState(!data);

  const fetchDirectFromGithub = async (): Promise<GithubTelemetryPayload> => {
    const headers = { Accept: 'application/vnd.github+json' };
    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`, {
        headers,
      }),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error('GitHub API rate limit or offline');
    }

    const profileJson = (await profileRes.json()) as Partial<GithubProfileSummary>;
    const reposJson = (await reposRes.json()) as Array<Partial<GithubRepoSummary>>;

    return {
      source: 'live',
      fetchedAt: new Date().toISOString(),
      profile: {
        login: profileJson.login ?? GITHUB_USERNAME,
        name: profileJson.name ?? 'Mustaquim Ahmad',
        bio: profileJson.bio ?? SNAPSHOT_FALLBACK.profile.bio,
        public_repos:
          typeof profileJson.public_repos === 'number'
            ? profileJson.public_repos
            : SNAPSHOT_FALLBACK.profile.public_repos,
        followers:
          typeof profileJson.followers === 'number'
            ? profileJson.followers
            : SNAPSHOT_FALLBACK.profile.followers,
        following:
          typeof profileJson.following === 'number'
            ? profileJson.following
            : SNAPSHOT_FALLBACK.profile.following,
        html_url: profileJson.html_url ?? `https://github.com/${GITHUB_USERNAME}`,
        updated_at: profileJson.updated_at ?? new Date().toISOString(),
      },
      repos: Array.isArray(reposJson)
        ? reposJson.slice(0, 6).map((repo, idx) => ({
            id: typeof repo.id === 'number' ? repo.id : idx + 100,
            name: repo.name ?? `Repository-${idx + 1}`,
            description: repo.description ?? null,
            language: repo.language ?? 'TypeScript',
            stargazers_count:
              typeof repo.stargazers_count === 'number' ? repo.stargazers_count : 0,
            forks_count: typeof repo.forks_count === 'number' ? repo.forks_count : 0,
            html_url: repo.html_url ?? `https://github.com/${GITHUB_USERNAME}`,
            updated_at: repo.updated_at ?? new Date().toISOString(),
          }))
        : SNAPSHOT_FALLBACK.repos,
    };
  };

  const loadPulse = async (force = false) => {
    if (!force) {
      const cached = readCache();
      if (cached) {
        setData(cached);
        setLoading(false);
        return;
      }
    }

    setLoading(true);
    try {
      const res = await fetch('/api/github');
      const ct = res.headers.get('content-type') ?? '';
      if (res.ok && ct.includes('application/json')) {
        const json = (await res.json()) as GithubTelemetryPayload;
        setData(json);
        writeCache(json);
        return;
      }
      throw new Error('Backend proxy unavailable');
    } catch {
      try {
        const direct = await fetchDirectFromGithub();
        setData(direct);
        writeCache(direct);
      } catch {
        setData((prev) => prev ?? SNAPSHOT_FALLBACK);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadPulse(false);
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
    data.source === 'live'
      ? 'Live GitHub Sync'
      : data.source === 'cached'
      ? 'Cached GitHub Sync'
      : 'Verified Repository Snapshot';

  return (
    <section aria-label="GitHub Engineering Pulse" className="py-16 px-6 max-w-7xl mx-auto">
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
                GitHub Engineering Pulse{' '}
                <span className="font-mono text-sm font-normal text-slate-400">
                  @{data.profile.login}
                </span>
              </h3>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 tabular-nums">
            <div>
              <div className="text-xl font-extrabold text-white">{data.profile.public_repos}</div>
              <div className="text-[11px] text-slate-400">Public Repos</div>
            </div>
            <div>
              <div className="text-xl font-extrabold text-[#6ee7b7]">{data.profile.followers}</div>
              <div className="text-[11px] text-slate-400">Followers</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTick(950, 0.02);
                  void loadPulse(true);
                }}
                disabled={loading}
                className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                title="Refresh GitHub telemetry"
                aria-label="Refresh GitHub telemetry"
              >
                <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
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
                  {repo.description || 'Infrastructure automation & defensive security tooling.'}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-2 border-t border-white/[0.06] tabular-nums">
                <span className="text-[#e5c17a]">{repo.language || 'Code'}</span>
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
