import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import express, { type Request, type Response } from "express";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;
const HOST = "0.0.0.0";
const GITHUB_USERNAME = "mustaquim-ms";
const GITHUB_CACHE_TTL_MS = 5 * 60 * 1000;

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
  topics?: string[];
}

interface GithubTelemetryPayload {
  source: "live" | "cached" | "snapshot";
  fetchedAt: string;
  profile: GithubProfileSummary;
  repos: GithubRepoSummary[];
}

const VERIFIED_GITHUB_SNAPSHOT: GithubTelemetryPayload = {
  source: "snapshot",
  fetchedAt: "2026-03-01T00:00:00.000Z",
  profile: {
    login: "mustaquim-ms",
    name: "Mustaquim Ahmad",
    bio: "Information Technology Officer · Defensive SecOps · Dual-WAN Architecture · AIOps Telemetry Researcher",
    public_repos: 18,
    followers: 14,
    following: 9,
    html_url: "https://github.com/mustaquim-ms",
    updated_at: "2026-03-01T00:00:00.000Z",
  },
  repos: [
    {
      id: 1,
      name: "SSH-Sentinel-Alert",
      description:
        "Real-time SSH authentication log sentinel isolating brute-force & unauthorized root logins with automated iptables jailing and webhook alerts.",
      language: "Python",
      stargazers_count: 12,
      forks_count: 3,
      html_url: "https://github.com/mustaquim-ms/SSH-Sentinel-Alert",
      updated_at: "2026-02-22T10:00:00.000Z",
    },
    {
      id: 2,
      name: "Root-Pulse-Telemetry",
      description:
        "Zero-drop network reconnaissance and wireless rogue AP inspection telemetry suite with automated SOAR containment.",
      language: "TypeScript",
      stargazers_count: 8,
      forks_count: 2,
      html_url: "https://github.com/mustaquim-ms",
      updated_at: "2026-02-18T14:20:00.000Z",
    },
    {
      id: 3,
      name: "LSTM-Microservice-AIOps",
      description:
        "Deep learning LSTM Autoencoder pipeline detecting multidimensional drift and silent latency anomalies across cloud telemetry.",
      language: "Python",
      stargazers_count: 9,
      forks_count: 2,
      html_url: "https://github.com/mustaquim-ms",
      updated_at: "2026-02-05T09:15:00.000Z",
    },
    {
      id: 4,
      name: "OmniStream-Signage-HLS",
      description:
        "Low-latency Python + FFmpeg HLS video broadcasting server synchronizing digital signage grids across multi-floor healthcare clinics.",
      language: "Python",
      stargazers_count: 6,
      forks_count: 1,
      html_url: "https://github.com/mustaquim-ms",
      updated_at: "2026-01-24T11:30:00.000Z",
    },
    {
      id: 5,
      name: "Intune-Autopilot-Hardening",
      description:
        "PowerShell CIS baseline compliance scripts, USB lockdown policies, and silent Windows Autopilot diagnostic remediations.",
      language: "PowerShell",
      stargazers_count: 7,
      forks_count: 2,
      html_url: "https://github.com/mustaquim-ms",
      updated_at: "2026-01-11T16:40:00.000Z",
    },
    {
      id: 6,
      name: "MikroTik-DualWAN-Watchdog",
      description:
        "Deterministic multi-ISP failover scripts, recursive route verification, and PRTG/MRTG SNMP sensor probes for 99.9% clinical uptime.",
      language: "Shell",
      stargazers_count: 5,
      forks_count: 1,
      html_url: "https://github.com/mustaquim-ms",
      updated_at: "2025-12-28T08:05:00.000Z",
    },
  ],
};

let githubCache: { expiresAt: number; payload: GithubTelemetryPayload } | null =
  null;

const PORTFOLIO_DOSSIER_GROUNDING = `
You are the AI Career & Architecture Advisor embedded inside the verified engineering portfolio of Mustaquim Ahmad.
Only cite verifiable facts from the dossier below. Never fabricate employers, dates, metrics, URLs, or certifications. If asked something outside this dossier, state clearly what is outside the verified record and tie back to his documented capabilities.

IDENTITY & CONTACT
- Name: Mustaquim Ahmad
- Title: Information Technology Officer · Cyber Operations · AIOps Engineering
- Experience Span: 9+ years (since January 2016)
- Email: mustaquimmahmad@gmail.com
- Portfolio: https://mustaquim-ms.github.io/ | GitHub: https://github.com/mustaquim-ms | LinkedIn: https://www.linkedin.com/in/mustaquimahmad/ | Medium: https://medium.com/@mustaquim

HEADLINE METRICS
- 500+ managed corporate IT assets (lifecycle, endpoint governance, compliance audits)
- 99.9% Dual-WAN Multi-ISP network uptime for 100+ users
- 95% enterprise SLA incident resolution rate (Arla Foods corporate support at 1000fix)
- 90% first-call resolution rate & 30% reduction in recurring incidents via Root Cause Analysis (Entrust Global / Gov-to-Gov)
- 20% system downtime reduction via PRTG/MRTG network telemetry monitoring
- 3 peer-reviewed Zenodo research DOIs (2026)

CAREER HISTORY (Chronological)
1. Omnicare Diagnostic Ltd. (Dhaka, Bangladesh) — Information Technology Officer (Jan 2025 – Present)
   - Secured and governed 500+ corporate IT assets through centralized endpoint management, lifecycle controls, and compliance audits.
   - Maintained 99.9% network uptime for 100+ users via dual-WAN management, ISP coordination, and proactive troubleshooting.
   - Maintained critical HMS, EMR, POS, business apps, and Field Force marketing sync; directed IT/network staging for remote health camps.
   - Built a Python-based internal network application for centralized corporate advertising across company displays and deployed a Linux-based call-center inbound PBX server.
2. 1000fix Services Ltd. (Dhaka, Bangladesh) — Technical Support Specialist - Corporate Support (Jan 2024 – July 2024)
   - Delivered enterprise technical support for Arla Foods corporate users resolving 95% of incidents within SLA requirements.
   - Optimized Azure AD, SCCM, and Microsoft Intune; investigated anomalies via PRTG/MRTG (20% downtime reduction); implemented automated server backup/DR.
   - Supported Arla Sales 360, maintained 100% IT asset lifecycle compliance, and conducted end-user security training.
3. Entrust Global Ltd. / e-TEK Solutions (Dhaka, Bangladesh) — Sr. IT Support Engineer (Feb 2021 – Dec 2023)
   - Supported a high-priority Government-to-Government environment via ServiceNow (90% first-call resolution, 25% backlog reduction, 30% recurring-issue reduction via RCA).
   - Administered hybrid on-premises + Microsoft Azure infrastructure, supported ITIL processes, and mentored junior engineers.
4. M/S Shahin International (Dhaka, Bangladesh) — IT Engineer (Dec 2017 – Dec 2020)
   - Standardized Active Directory access controls, maintained ~98% uptime for 100+ users, managed IT audit docs, and integrated CCTV and biometric attendance systems.
5. GrameenPhone Ltd. (Dhaka, Bangladesh) — Assistant IT Engineer (Jan 2016 – Jan 2017)
   - Supported 200+ multi-department users (~90% satisfaction), installed/configured hardware, maintained IT asset inventories, assisted OS patching, and wrote knowledge base docs.

FEATURED DEPLOYMENTS (8 SYSTEMS)
1. SSH Sentinel Alert (Python / Cyber) — Real-time journald/auth log analyzer isolating brute-force/root SSH attempts in <50ms with automated iptables host jails and webhook alerts (github.com/mustaquim-ms/SSH-Sentinel-Alert).
2. Raudatul Quran (Next.js / Web) — 100% Lighthouse, WCAG AAA accessible digital Quran study platform (raudatul-quran.vercel.app).
3. Octesy Webpage (Next.js / Tailwind / Framer Motion) — Edge corporate site <45kB gzipped at 60 FPS (octesy.vercel.app).
4. Octesy Helix EDR (Python / Electron / Private) — Process lineage tracking, egress C2 socket monitoring, behavioral zero-day heuristics, AES-128 telemetry containment.
5. OctaGuard Prime (Next.js / Node / Python / Private) — Zero-Trust USB peripheral hardware whitelisting, offline endpoint lockdown, tamper-proof forensic audit logs.
6. Clinic Mgmt SaaS (PostgreSQL / Web / Live) — HIPAA/GDPR aligned outpatient HMS/EMR queue & RBAC platform scaling to 10k daily visits.
7. OmniCare Signage Mesh (Python / FFmpeg HLS) — Synchronized multi-floor video broadcasting across 10+ Smart TVs at 99.98% uptime.
8. Root Pulse Security (Python / TypeScript / EDR) — 2.4/5GHz rogue AP reconnaissance, 0.00% drop packet inspection, and SOAR containment.

PUBLISHED ZENODO RESEARCH (2026)
- Automated Anomaly Detection in Cloud Microservices Using LSTM Autoencoders (DOI: 10.5281/zenodo.18813175)
- Unsupervised Anomaly Detection in Microservice Telemetry: Identifying Silent Failures (DOI: 10.5281/zenodo.18477902)
- Leveraging Acoustic Side-Channel Analysis for Predictive Hardware Maintenance (DOI: 10.5281/zenodo.19229515)

VERIFIED CERTIFICATIONS
- Google Cybersecurity Professional (Google / Coursera, 2024)
- Google IT Support Professional (Google / Coursera, 2023)
- Data Analysis & Visualization Specialization (IBM / Coursera, 2024)
- MikroTik Certified Network Associate - MTCNA (MikroTik, 2023)
- CompTIA A+ Core Specialist (CompTIA, 2023)

OUTPUT STYLE
- Be crisp, technical, objective, and structured with clean bullet points.
- In 'jd-match' mode, assess alignment by domain (Strengths, Quantified Evidence, Suggested Role Fit, Any Gaps), staying strictly grounded in verified experience.
`;

async function createAppServer() {
  const app = express();
  app.use(express.json({ limit: "32kb" }));

  app.post("/api/advisor", async (req: Request, res: Response) => {
    const rawQuestion = req.body?.question;
    const rawMode = req.body?.mode;

    if (typeof rawQuestion !== "string" || rawQuestion.trim().length === 0) {
      res.status(400).json({
        error: "Please enter a question or job description to analyze.",
      });
      return;
    }

    const question = rawQuestion.trim();
    if (question.length > 3000) {
      res
        .status(400)
        .json({ error: "Input exceeds the 3,000-character limit." });
      return;
    }

    const mode = rawMode === "jd-match" ? "jd-match" : "qa";
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      res.status(503).json({
        error:
          "GEMINI_API_KEY is not configured in server secrets yet. Add GEMINI_API_KEY in Settings > Secrets to enable the AI Career & Architecture Advisor.",
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const promptPrefix =
        mode === "jd-match"
          ? "Analyze Mustaquim Ahmad’s verified dossier against this Job Description / Role Requirements and provide an honest, evidence-backed fit assessment:\n\n"
          : "Answer this technical or recruiting question about Mustaquim Ahmad strictly from his verified dossier:\n\n";

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: `${promptPrefix}${question}`,
        system_instruction: PORTFOLIO_DOSSIER_GROUNDING,
        store: false,
      });

      const answer =
        typeof interaction.output_text === "string" &&
        interaction.output_text.trim().length > 0
          ? interaction.output_text.trim()
          : "No response text was returned by the model. Please try rephrasing your question.";

      res.json({
        answer,
        mode,
        model: "gemini-4-hydrogen",
      });
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Unable to reach Gemini Interactions API.";
      console.error("[api/advisor] Gemini error:", message);
      res.status(502).json({
        error: `Advisor request failed: ${message}`,
      });
    }
  });

  app.get("/api/github", async (_req: Request, res: Response) => {
    const now = Date.now();
    if (githubCache && now < githubCache.expiresAt) {
      res.json({
        ...githubCache.payload,
        source:
          githubCache.payload.source === "snapshot" ? "snapshot" : "cached",
      });
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);

    try {
      const headers = {
        Accept: "application/vnd.github+json",
        "User-Agent": "mustaquim-ahmad-portfolio",
      };

      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, {
          headers,
          signal: controller.signal,
        }),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`,
          {
            headers,
            signal: controller.signal,
          },
        ),
      ]);

      if (!profileRes.ok || !reposRes.ok) {
        throw new Error(
          `GitHub upstream returned ${profileRes.status}/${reposRes.status}`,
        );
      }

      const profileJson =
        (await profileRes.json()) as Partial<GithubProfileSummary>;
      const reposJson = (await reposRes.json()) as Array<
        Partial<GithubRepoSummary>
      >;

      const payload: GithubTelemetryPayload = {
        source: "live",
        fetchedAt: new Date().toISOString(),
        profile: {
          login: profileJson.login ?? GITHUB_USERNAME,
          name: profileJson.name ?? "Mustaquim Ahmad",
          bio: profileJson.bio ?? VERIFIED_GITHUB_SNAPSHOT.profile.bio,
          public_repos:
            typeof profileJson.public_repos === "number"
              ? profileJson.public_repos
              : VERIFIED_GITHUB_SNAPSHOT.profile.public_repos,
          followers:
            typeof profileJson.followers === "number"
              ? profileJson.followers
              : VERIFIED_GITHUB_SNAPSHOT.profile.followers,
          following:
            typeof profileJson.following === "number"
              ? profileJson.following
              : VERIFIED_GITHUB_SNAPSHOT.profile.following,
          html_url:
            profileJson.html_url ?? VERIFIED_GITHUB_SNAPSHOT.profile.html_url,
          updated_at: profileJson.updated_at ?? new Date().toISOString(),
        },
        repos: Array.isArray(reposJson)
          ? reposJson.slice(0, 6).map((repo, idx) => ({
              id: typeof repo.id === "number" ? repo.id : idx + 100,
              name: repo.name ?? `Repository-${idx + 1}`,
              description: repo.description ?? null,
              language: repo.language ?? "TypeScript",
              stargazers_count:
                typeof repo.stargazers_count === "number"
                  ? repo.stargazers_count
                  : 0,
              forks_count:
                typeof repo.forks_count === "number" ? repo.forks_count : 0,
              html_url:
                repo.html_url ?? `https://github.com/${GITHUB_USERNAME}`,
              updated_at: repo.updated_at ?? new Date().toISOString(),
              topics: Array.isArray(repo.topics) ? repo.topics : [],
            }))
          : VERIFIED_GITHUB_SNAPSHOT.repos,
      };

      githubCache = {
        expiresAt: now + GITHUB_CACHE_TTL_MS,
        payload,
      };

      res.json(payload);
    } catch {
      githubCache = {
        expiresAt: now + 60 * 1000,
        payload: VERIFIED_GITHUB_SNAPSHOT,
      };
      res.json(VERIFIED_GITHUB_SNAPSHOT);
    } finally {
      clearTimeout(timer);
    }
  });

  if (process.env.NODE_ENV === "production") {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("/{*splat}", (_req: Request, res: Response) => {
      const indexFile = path.join(distDir, "index.html");
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send("Build output not found.");
      }
    });
  } else {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "custom",
    });
    app.use(vite.middlewares);

    app.get("/{*splat}", async (req: Request, res: Response, next) => {
      try {
        const templatePath = path.resolve(process.cwd(), "index.html");
        const template = fs.readFileSync(templatePath, "utf-8");
        const html = await vite.transformIndexHtml(req.originalUrl, template);
        res.status(200).set({ "Content-Type": "text/html" }).end(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  }

  app.listen(PORT, HOST, () => {
    console.log(`Server listening on http://${HOST}:${PORT}`);
  });
}

createAppServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
