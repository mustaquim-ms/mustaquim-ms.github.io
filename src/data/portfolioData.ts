import {
  SkillItem,
  DeploymentProject,
  ResearchPaper,
  CareerExperience,
  Certification,
  BlogPost,
  ProductItem,
} from "../types/portfolio";

export const SKILLS_DATA: SkillItem[] = [
  // Row 1
  {
    id: "it-support",
    name: "IT Support Specialist",
    percentage: 95,
    iconName: "Laptop",
    category: "Infrastructure",
    tags: ["Tier 2 Escalations", "Microsoft 365", "ServiceNow"],
    summary:
      "Frontline and escalated Tier 1/2 enterprise resolution spanning Microsoft 365, endpoint fleets, and strict SLA-governed ServiceNow operations.",
  },
  {
    id: "cloud-endpoint",
    name: "Cloud & Endpoint",
    percentage: 95,
    iconName: "Cloud",
    category: "Cloud",
    tags: ["Azure AD", "Intune", "Autopilot"],
    summary:
      "Centralized cloud endpoint governance across Azure AD, Microsoft Intune, and zero-touch Windows Autopilot fleet provisioning.",
  },
  {
    id: "network-arch",
    name: "Network Architecture",
    percentage: 92,
    iconName: "Network",
    category: "Infrastructure",
    tags: ["Dual-WAN Failover", "Cisco Switching", "VLAN Topology"],
    summary:
      "Deterministic Dual-WAN multi-ISP failover cores, 802.1Q VLAN isolation, and resilient Cisco/MikroTik routing sustaining 99.9%+ uptime.",
  },
  {
    id: "itsm-operations",
    name: "ITSM & Operations",
    percentage: 92,
    iconName: "Settings",
    category: "Infrastructure",
    tags: ["ServiceNow", "ITIL v4", "SLA Management"],
    summary:
      "Structured ITIL v4 incident, change, and service lifecycle engineering maintaining 90–95% SLA resolution efficiency.",
  },
  {
    id: "defensive-sec",
    name: "Defensive Security",
    percentage: 90,
    iconName: "Shield",
    category: "Cybersecurity",
    tags: ["Zero-Trust", "Endpoint Protection", "MFA / IAM"],
    summary:
      "Zero-Trust defensive posture combining hardware MFA, identity perimeter hardening, and behavioral endpoint threat mitigation.",
  },

  // Row 2
  {
    id: "automation-scripting",
    name: "Automation & Scripting",
    percentage: 88,
    iconName: "Terminal",
    category: "Infrastructure",
    tags: ["Python", "PowerShell", "Bash Daemons"],
    summary:
      "Production Python, PowerShell, and Bash automation daemons eliminating repetitive diagnostic delays and manual infrastructure remediation.",
  },
  {
    id: "infra-mgmt",
    name: "Enterprise Infrastructure",
    percentage: 95,
    iconName: "Server",
    category: "Infrastructure",
    tags: ["Windows Server", "SCCM", "Datacenter Racks"],
    summary:
      "Hybrid server orchestration spanning Windows Server, SCCM/MECM co-management, and high-availability datacenter rack operations.",
  },
  {
    id: "monitoring-telemetry",
    name: "Monitoring & Telemetry",
    percentage: 90,
    iconName: "Activity",
    category: "Infrastructure",
    tags: ["PRTG", "MRTG", "Log Analytics"],
    summary:
      "Real-time SNMP sensor visibility across PRTG, MRTG, and centralized log analytics reducing undetected downtime by 20%+.",
  },
  {
    id: "database-mgmt",
    name: "Database Operations",
    percentage: 90,
    iconName: "Database",
    category: "Infrastructure",
    tags: ["SQL Server", "MySQL", "PostgreSQL"],
    summary:
      "Operational administration, performance integrity, and backup governance across SQL Server, MySQL, and PostgreSQL production stores.",
  },
  {
    id: "aiops-ml",
    name: "AIOps & Machine Learning",
    percentage: 88,
    iconName: "Cpu",
    category: "AIOps",
    tags: ["LSTM Autoencoders", "Anomaly Detection", "Telemetry"],
    summary:
      "Applied deep-learning sequence autoencoders and unsupervised telemetry scoring to surface silent failures before SLA breaches.",
  },

  // Row 3
  {
    id: "web-engineering",
    name: "Web Engineering",
    percentage: 90,
    iconName: "Code",
    category: "Cloud",
    tags: ["React", "Next.js", "Tailwind CSS"],
    summary:
      "High-performance full-stack web engineering with Next.js, React, TypeScript, and Tailwind CSS for SaaS dashboards and platforms.",
  },
  {
    id: "identity-mgmt",
    name: "Identity Management",
    percentage: 94,
    iconName: "Fingerprint",
    category: "Cybersecurity",
    tags: ["Entra ID (Azure AD)", "SSO / SAML", "RBAC Models"],
    summary:
      "Least-privilege RBAC governance, SSO/SAML authentication pipelines, and Entra ID lifecycle automation across enterprise tenants.",
  },
  {
    id: "healthcare-hms",
    name: "Healthcare IT Systems",
    percentage: 94,
    iconName: "Crosshair",
    category: "Infrastructure",
    tags: ["HMS Platforms", "EMR Systems", "POS Data Flow"],
    summary:
      "24/7 clinical stewardship of Hospital Management (HMS), Electronic Medical Records (EMR), and POS diagnostic workflows.",
  },
  {
    id: "usb-sentry",
    name: "Peripheral & USB Sentinel",
    percentage: 90,
    iconName: "Lock",
    category: "Cybersecurity",
    tags: ["Hardware Whitelists", "Data Leak Prevention", "Lockdown"],
    summary:
      "Zero-Trust USB and peripheral hardware whitelisting preventing unauthorized storage exfiltration and offline device tampering.",
  },
  {
    id: "linux-bastion",
    name: "Linux Administration",
    percentage: 88,
    iconName: "HardDrive",
    category: "Infrastructure",
    tags: ["Ubuntu / Debian", "Call-Center PBX", "Hardened Kernels"],
    summary:
      "Production Ubuntu/Debian server engineering powering hardened SSH bastion gateways, automated cron tooling, and PBX voice systems.",
  },

  // Row 4
  {
    id: "backup-disaster",
    name: "Disaster Recovery (DR)",
    percentage: 92,
    iconName: "Archive",
    category: "Infrastructure",
    tags: ["Automated Backups", "RTO / RPO", "Failover Drills"],
    summary:
      "Automated backup pipelines, strict RTO/RPO recovery targets, and verified failover drills safeguarding business continuity.",
  },
  {
    id: "firewalls-perimeter",
    name: "Perimeter Firewalls",
    percentage: 91,
    iconName: "ShieldAlert",
    category: "Cybersecurity",
    tags: ["Edge Rulesets", "Intrusion Suppression", "NAT / ACL"],
    summary:
      "Precision perimeter NAT/ACL engineering, edge firewall rulesets, and automated iptables intrusion suppression.",
  },
  {
    id: "telephony-voip",
    name: "Telephony & Call Routing",
    percentage: 87,
    iconName: "PhoneCall",
    category: "Infrastructure",
    tags: ["Linux VoIP Server", "Inbound Queues", "SIP Trunking"],
    summary:
      "Custom Linux-based call-center VoIP servers handling controlled inbound routing, trunk resilience, and queue stability.",
  },
  {
    id: "digital-signage",
    name: "Network Broadcasting",
    percentage: 89,
    iconName: "Tv",
    category: "Infrastructure",
    tags: ["FFmpeg Servers", "Concurrent Video", "Display Grids"],
    summary:
      "Synchronized Python & FFmpeg HLS media broadcasting servers powering multi-floor clinical and corporate smart display grids.",
  },
  {
    id: "biometric-cctv",
    name: "Biometrics & CCTV Mesh",
    percentage: 90,
    iconName: "Eye",
    category: "Infrastructure",
    tags: ["Biometric Attendance", "IP Cameras", "Access Gates"],
    summary:
      "Physical-to-digital security integration spanning IP CCTV networks, biometric attendance arrays, and controlled access gates.",
  },

  // Row 5
  {
    id: "hardware-staging",
    name: "Hardware Diagnostics",
    percentage: 95,
    iconName: "Wrench",
    category: "Infrastructure",
    tags: ["Component Testing", "Thermal Limits", "Field Staging"],
    summary:
      "Rapid component-level diagnostics, thermal limit verification, and remote health-camp hardware staging at enterprise scale.",
  },
  {
    id: "incident-rca",
    name: "Root Cause Analysis (RCA)",
    percentage: 93,
    iconName: "Search",
    category: "Infrastructure",
    tags: ["Problem Management", "Incident Post-Mortems", "Knowledge Base"],
    summary:
      "Methodical post-mortem investigations and SOP documentation eliminating recurring outages by up to 30% across critical stacks.",
  },
  {
    id: "asset-governance",
    name: "IT Asset Governance",
    percentage: 96,
    iconName: "ClipboardCheck",
    category: "Infrastructure",
    tags: ["500+ Node Lifecycle", "Vendor Procurement", "Audit Defense"],
    summary:
      "End-to-end lifecycle tracking, procurement control, and audit-ready governance across 500+ corporate technology assets.",
  },
  {
    id: "soc-triaging",
    name: "SOC & Threat Triage",
    percentage: 91,
    iconName: "Shield",
    category: "Cybersecurity",
    tags: ["Log Analysis", "Threat Remediation", "Defense Protocols"],
    summary:
      "Real-time security log correlation, rogue AP and brute-force triage, and rapid host quarantine under active incident response.",
  },
  {
    id: "systems-hardening",
    name: "System Hardening & CIS",
    percentage: 92,
    iconName: "Server",
    category: "Cybersecurity",
    tags: ["CIS Benchmarks", "Port Audits", "Vulnerability Mitigation"],
    summary:
      "Proactive CIS benchmark compliance, port-surface auditing, and OS patch pipelines reducing enterprise vulnerability exposure.",
  },
];

export const CAREER_DATA: CareerExperience[] = [
  {
    id: "omnicare",
    period: "Jan 2025 - Present",
    company: "Omnicare Diagnostic Ltd.",
    role: "Information Technology Officer",
    location: "Dhaka, Bangladesh",
    description:
      "Secured and managed 500+ corporate IT assets through centralized endpoint management, dual-WAN 99.9% network uptime, healthcare HMS/EMR/POS governance, and custom Python/Linux infrastructure.",
    keyHighlight:
      "Secured 500+ enterprise IT assets and maintained 99.9% network uptime for 100+ users across dual-WAN infrastructure and clinical HMS/EMR/POS platforms.",
    techStack: [
      "Dual-WAN Management",
      "HMS / EMR / POS",
      "Microsoft Endpoint & IAM",
      "Python Network Broadcaster",
      "Linux Call-Center Server",
      "500+ Asset Governance",
    ],
    responsibilities: [
      "Secured and managed 500+ corporate IT assets through centralized endpoint management, lifecycle controls, inventory tracking, and compliance documentation.",
      "Enforced endpoint security, automated backups, and regular security-focused audits to strengthen data integrity, availability, and privacy compliance.",
      "Maintained 99.9% network uptime for 100+ users through dual-WAN management, infrastructure monitoring, ISP coordination, and proactive troubleshooting.",
      "Delivered Tier 1 and Tier 2 technical support for hardware, networking, systems, and security-related incidents across the organization.",
      "Maintained critical HMS, EMR, POS, and business applications, identifying and resolving operational and data-flow issues affecting business processes.",
      "Administered Microsoft-based endpoint and identity environments with emphasis on secure device management and controlled access.",
      "Managed vendor relationships and technology procurement processes while maintaining appropriate documentation and financial verification controls.",
      "Governed the complete lifecycle of 500+ enterprise IT assets, supporting accountability, security, inventory accuracy, and compliance tracking.",
      "Administered Field Force marketing software and supported secure data synchronization for distributed users.",
      "Directed IT infrastructure and network staging for remote corporate health camps, maintaining application availability and operational continuity.",
      "Built and deployed a Python-based internal network application for centralized corporate advertising across company displays.",
      "Configured and deployed a Linux-based call-center server to support controlled inbound call handling and routing.",
    ],
  },
  {
    id: "1000fix",
    period: "Jan 2024 - July 2024",
    company: "1000fix Services Ltd.",
    role: "Technical Support Specialist - Corporate Support",
    location: "Dhaka, Bangladesh",
    description:
      "Delivered enterprise technical support for Arla Foods corporate users, resolving 95% of incidents within SLA requirements while optimizing Azure AD, SCCM, Intune, and PRTG/MRTG telemetry.",
    keyHighlight:
      "Resolved 95% of Arla Foods incidents within SLA requirements and contributed to a 20% downtime reduction using PRTG and MRTG.",
    techStack: [
      "Arla Foods SLA Support",
      "Azure AD, SCCM & Intune",
      "PRTG & MRTG Telemetry",
      "Arla Sales 360",
      "Backup & Disaster Recovery",
    ],
    responsibilities: [
      "Delivered enterprise technical support for Arla Foods corporate users, resolving 95% of incidents within SLA requirements.",
      "Optimized Azure AD, SCCM, and Microsoft Intune configurations to improve endpoint security, identity administration, and deployment efficiency.",
      "Investigated network anomalies using PRTG and MRTG, contributing to a 20% reduction in system downtime.",
      "Supported incident investigation and remediation across endpoint, network, application, and identity-related environments.",
      "Implemented automated backup and disaster recovery protocols across core servers to strengthen business continuity and data protection.",
      "Maintained 100% compliance with IT asset management policies from procurement through end-of-life disposal.",
      "Supported Arla Sales 360 infrastructure and application operations, maintaining secure and reliable data synchronization.",
      "Partnered with cross-functional IT teams on technical projects involving system integration and incident response.",
      "Conducted technical training for end users to reduce recurring incidents and improve security-aware technology usage.",
    ],
  },
  {
    id: "entrust",
    period: "Feb 2021 - Dec 2023",
    company: "Entrust Global Ltd. / e-TEK Solutions",
    role: "Sr. IT Support Engineer",
    location: "Dhaka, Bangladesh",
    description:
      "Supported a high-priority Government-to-Government technology environment through ServiceNow, maintaining a 90% first-call resolution rate, 25% backlog reduction, and hybrid Azure infrastructure.",
    keyHighlight:
      "Maintained a 90% first-call resolution rate, reduced ticket backlog by 25%, and cut recurring issues by 30% via Root Cause Analysis (RCA).",
    techStack: [
      "ServiceNow ITSM",
      "Government-to-Government (G2G)",
      "On-Prem & Microsoft Azure",
      "Root Cause Analysis (RCA)",
      "ITIL Service Management",
    ],
    responsibilities: [
      "Supported a high-priority Government-to-Government technology environment, resolving complex technical escalations through ServiceNow.",
      "Maintained a 90% first-call resolution rate while reducing the overall incident backlog by 25%.",
      "Conducted Root Cause Analysis (RCA) on recurring incidents and implemented corrective actions that reduced recurring issues by 30%.",
      "Administered hybrid infrastructure spanning on-premises servers and Microsoft Azure, with emphasis on availability, security, and operational resilience.",
      "Analyzed system logs and infrastructure performance metrics to identify network bottlenecks, abnormal behavior, and reliability issues.",
      "Supported ITIL-based incident, change, and service management processes.",
      "Mentored junior engineers on structured troubleshooting, incident management, and technical service practices.",
      "Maintained technical documentation and incident knowledge to support consistent remediation and operational governance.",
    ],
  },
  {
    id: "shahin",
    period: "Dec 2017 - Dec 2020",
    company: "M/S Shahin International",
    role: "IT Engineer",
    location: "Dhaka, Bangladesh",
    description:
      "Standardized Active Directory access controls and resolved infrastructure incidents for 100+ users with ~98% uptime, while supporting IT audits, CCTV, and biometric attendance integration.",
    keyHighlight:
      "Maintained approximately 98% system uptime across 100+ users while standardizing Active Directory permissions and integrating CCTV & biometric arrays.",
    techStack: [
      "Active Directory Controls",
      "Network & Log Telemetry",
      "CCTV & Biometrics",
      "IT Audit Governance",
      "Preventive Maintenance",
    ],
    responsibilities: [
      "Standardized user access controls and Active Directory permissions to reduce security exposure and streamline secure employee onboarding.",
      "Diagnosed and resolved infrastructure, hardware, software, and network incidents for 100+ users, maintaining approximately 98% system uptime.",
      "Monitored network traffic, system logs, and infrastructure performance to identify bottlenecks and potential security/reliability issues.",
      "Maintained technical documentation, asset inventories, and change logs to support IT audits and governance requirements.",
      "Maintained operating-system and software updates to strengthen system security and performance.",
      "Supported CCTV, biometric attendance, and peripheral systems while maintaining integration with core IT infrastructure.",
      "Performed preventive maintenance and infrastructure performance tuning to reduce equipment failure risk.",
      "Provided on-site and remote technical support with rapid incident resolution.",
    ],
  },
  {
    id: "grameenphone",
    period: "Jan 2016 - Jan 2017",
    company: "GrameenPhone Ltd.",
    role: "Assistant IT Engineer",
    location: "Dhaka, Bangladesh",
    description:
      "Installed, configured, and supported enterprise hardware, OS patching, and IT asset inventories across 200+ multi-department users with ~90% user satisfaction.",
    keyHighlight:
      "Supported 200+ users across multiple departments with approximately 90% user satisfaction while maintaining enterprise OS patching and asset databases.",
    techStack: [
      "Enterprise Hardware Staging",
      "OS Patch Deployment",
      "IT Asset Databases",
      "Knowledge Base Docs",
    ],
    responsibilities: [
      "Installed, configured, and troubleshot enterprise hardware, operating systems, applications, and peripherals.",
      "Supported 200+ users across multiple departments while maintaining approximately 90% user satisfaction.",
      "Monitored system performance and identified potential hardware failures to reduce operational and data-loss risks.",
      "Maintained IT asset databases and inventory records for accountability and tracking.",
      "Assisted with enterprise OS patching and software updates to maintain security and system reliability.",
      "Created technical knowledge documentation covering common incidents and remediation procedures.",
    ],
  },
];

export const PROJECTS_DATA: DeploymentProject[] = [
  {
    id: "ssh-sentinel",
    index: "01",
    category: "Cybersecurity",
    title: "SSH Sentinel Alert",
    description:
      "An automated defensive security script that continuously monitors SSH authentication logs in real-time. Instantly isolates brute-force access attempts or unauthorized root logins and triggers multi-channel defensive mitigations.",
    architectureHighlights: [
      "Continuously tails journald/auth logs to isolate brute-force and root login attempts in under 50ms.",
      "Automates iptables host jail isolation and dispatches instant security webhook alerts.",
      "Built lightweight Python daemon footprint suited for exposed Linux bastion gateways.",
    ],
    tags: ["Python", "Cybersecurity", "Server Automation", "Log Forensics"],
    image: "/public/assets/images/projects/5.png",
    githubUrl: "https://github.com/mustaquim-ms/SSH-Sentinel-Alert",
    featured: true,
    metrics: [
      { label: "Detection Speed", value: "<50ms" },
      { label: "Attack Vector", value: "Brute-force SSH" },
      { label: "Mitigation", value: "Auto iptables Jail" },
    ],
  },
  {
    id: "raudatul-quran",
    index: "02",
    category: "Web & SaaS",
    title: "Raudatul Quran",
    description:
      "A minimal, immersive digital platform designed for deep Quranic reflection and linguistic study. Engineered with focus on fluid typography, distraction-free reading, and responsive accessibility.",
    architectureHighlights: [
      "Optimized Next.js rendering pipeline achieving 100% Lighthouse performance scores.",
      "Crafted fluid Arabic script scaling and high-contrast WCAG AAA reading ergonomics.",
      "Eliminated visual clutter for calm, distraction-free study across desktop and mobile.",
    ],
    tags: ["Web App", "UI/UX Design", "Typography", "Next.js"],
    image: "/public/assets/images/projects/1.jpg",
    liveUrl: "https://raudatul-quran.vercel.app/",
    featured: true,
    metrics: [
      { label: "Performance", value: "100% Lighthouse" },
      { label: "Accessibility", value: "WCAG AAA" },
      { label: "Typography", value: "Arabic Fluid Scale" },
    ],
  },
  {
    id: "octesy-webpage",
    index: "03",
    category: "Web & SaaS",
    title: "Octesy Webpage",
    description:
      "A high-performance modern corporate landing page featuring smooth scroll animations, responsive architecture, zero-latency micro-interactions, and a sleek cyber aesthetic.",
    architectureHighlights: [
      "Engineered lean TypeScript & Tailwind CSS v4 architecture under 45kB gzipped.",
      "Choreographed compositor-only Framer Motion transitions locked at 60 FPS.",
      "Responsive grid system tailored for high-conversion enterprise storytelling.",
    ],
    tags: ["Next.js", "Tailwind CSS", "Framer Motion", "TypeScript"],
    image: "/public/assets/images/projects/2.png",
    liveUrl: "https://octesy.vercel.app/",
    featured: true,
    metrics: [
      { label: "Bundle Size", value: "<45kB Gzip" },
      { label: "FPS", value: "60 FPS Smooth" },
      { label: "Architecture", value: "Next.js Edge" },
    ],
  },
  {
    id: "octesy-helix-edr",
    index: "04",
    category: "Cybersecurity",
    title: "Octesy Helix EDR",
    description:
      "An enterprise-grade behavioral EDR suite featuring real-time process lineage tracking, egress socket monitoring, zero-day heuristic scoring, and automated AES-128 threat containment.",
    architectureHighlights: [
      "Tracks real-time process parent-child lineage trees and suspicious outbound C2 sockets.",
      "Applies behavioral heuristic scoring to flag anomalous zero-day execution patterns.",
      "Triggers instant automated host isolation and AES-128 encrypted telemetry quarantine.",
    ],
    tags: ["Python", "Electron", "Cybersecurity", "C2 Detection"],
    image: "/public/assets/images/projects/3.png",
    isPrivate: true,
    metrics: [
      { label: "Containment", value: "Instant Isolation" },
      { label: "Heuristics", value: "Behavioral Trees" },
      { label: "Encryption", value: "AES-128 Vault" },
    ],
  },
  {
    id: "octaguard-prime",
    index: "05",
    category: "Cybersecurity",
    title: "OctaGuard Prime",
    description:
      "A sophisticated production-level endpoint security suite featuring remote USB sentinel control, automated offline lockdown protocols, tamper-proof audit trails, and live forensic metadata logging.",
    architectureHighlights: [
      "Enforces Zero-Trust hardware whitelisting to neutralize unauthorized USB storage.",
      "Executes autonomous offline lockdown policies when endpoints lose management heartbeat.",
      "Captures tamper-proof forensic audit logs with distributed Python/Node.js daemons.",
    ],
    tags: ["Next.js", "Node.js", "Python", "Zero-Trust"],
    image: "/public/assets/images/projects/6.jpg",
    isPrivate: true,
    metrics: [
      { label: "Protocol", value: "Zero-Trust USB" },
      { label: "Architecture", value: "Distributed Daemon" },
      { label: "Audit Trail", value: "Tamper-Proof" },
    ],
  },
  {
    id: "clinic-mgmt-saas",
    index: "06",
    category: "Web & SaaS",
    title: "Clinic Mgmt SaaS",
    description:
      "A comprehensive, HIPAA-compliant SaaS platform for managing outpatient clinic operations, including encrypted patient records, role-based staff scheduling, and appointment queues.",
    architectureHighlights: [
      "Architected encrypted PostgreSQL schemas aligned with HIPAA & GDPR privacy controls.",
      "Implemented strict RBAC access separation across physicians, front desk, and admins.",
      "Streamlined outpatient queue orchestration scaling to 10k daily patient visits.",
    ],
    tags: ["SaaS Dashboard", "Healthcare IT", "Authentication", "PostgreSQL"],
    image: "/public/assets/images/projects/4.jpg",
    liveUrl: "https://octesy-clinic-saas.vercel.app/login",
    metrics: [
      { label: "Compliance", value: "HIPAA & GDPR" },
      { label: "Throughput", value: "10k Daily Visits" },
      { label: "Access Control", value: "Strict RBAC" },
    ],
  },
  {
    id: "omnicare-signage",
    index: "07",
    category: "Systems & Net",
    title: "OmniCare Signage Mesh",
    description:
      "Architected a low-cost, high-reliability centralized advertisement broadcasting system across a multi-floor medical building, managing concurrent synchronized video streaming for 10+ Smart TVs via custom Python servers.",
    architectureHighlights: [
      "Built custom Python HLS streaming controller distributing synchronized signage feeds over LAN/WLAN.",
      "Engineered FFmpeg encoding pipelines sustaining 99.98% uptime across 10+ floor displays.",
      "Replaced costly proprietary signage hardware with zero-license local server infrastructure.",
    ],
    tags: ["Python", "LAN/WLAN", "FFmpeg", "HLS Streaming"],
    image: "/public/assets/images/projects/7.jpg",
    metrics: [
      { label: "Scale", value: "30+ Smart TVs" },
      { label: "Uptime", value: "99.98%" },
      { label: "Transport", value: "FFmpeg HLS" },
    ],
  },
  {
    id: "root-pulse",
    index: "08",
    category: "Systems & Net",
    title: "Root Pulse Security",
    description:
      "Real-time network telemetry suite with Wi-Fi reconnaissance, rogue AP detection, automated packet inspection, and SOAR host containment integrations.",
    architectureHighlights: [
      "Scans 2.4GHz and 5GHz wireless bands continuously to detect rogue access points.",
      "Performs automated zero-drop packet inspection paired with TypeScript telemetry dashboards.",
      "Integrates SOAR host-containment triggers on anomalous lateral LAN activity.",
    ],
    tags: ["Python", "TypeScript", "EDR", "Packet Sniffing"],
    image: "/public/assets/images/projects/8.png",
    githubUrl: "https://github.com/mustaquim-ms",
    metrics: [
      { label: "Packet Drop", value: "0.00%" },
      { label: "Recon Scope", value: "2.4 & 5GHz" },
      { label: "Response", value: "SOAR Containment" },
    ],
  },
];

export const RESEARCH_DATA: ResearchPaper[] = [
  {
    id: "res-lstm-microservices",
    title:
      "Automated Anomaly Detection in Cloud Microservices Using LSTM Autoencoders",
    badge: "AIOps / Machine Learning",
    description:
      "Presents a deep learning framework leveraging LSTM Autoencoders to detect multidimensional performance degradation and latency anomalies in distributed cloud topologies before user impact occurs.",
    keyFindings: [
      "Captures multidimensional temporal drift across CPU, memory, and latency streams.",
      "Detects anomalous reconstruction spikes ahead of user-facing cloud SLA impact.",
      "Reduces false-positive noisy alerts compared to static threshold rules.",
    ],
    bibtex: `@article{ahmad_lstm_autoencoders_zen18813175,
  author    = {Mustaquim Ahmad},
  title     = {Automated Anomaly Detection in Cloud Microservices Using LSTM Autoencoders},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.18813175},
  url       = {https://zenodo.org/records/18813175}
}`,
    url: "https://zenodo.org/records/18813175",
    doi: "10.5281/zenodo.18813175",
  },
  {
    id: "res-unsupervised-telemetry",
    title:
      "Unsupervised Anomaly Detection in Microservice Telemetry: Identifying Silent Failures",
    badge: "Microservice Telemetry",
    description:
      "Explores multivariate unsupervised clustering applied to distributed tracing spans, uncovering silent cascade failures and asynchronous thread deadlocks in containerized workloads.",
    keyFindings: [
      "Uncovers non-crashing grey failures and asynchronous thread deadlocks across tracing spans.",
      "Operates completely unsupervised without requiring labeled incident training sets.",
      "Isolates silent cascade bottlenecks inside distributed containerized workloads.",
    ],
    bibtex: `@article{ahmad_silent_failures_zen18477902,
  author    = {Mustaquim Ahmad},
  title     = {Unsupervised Anomaly Detection in Microservice Telemetry: Identifying Silent Failures},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.18477902},
  url       = {https://zenodo.org/records/18477902}
}`,
    url: "https://zenodo.org/records/18477902",
    doi: "10.5281/zenodo.18477902",
  },
  {
    id: "res-acoustic-hardware",
    title:
      "Leveraging Acoustic Side-Channel Analysis for Predictive Hardware Maintenance",
    badge: "Hardware Maintenance & IoT",
    description:
      "Demonstrates non-invasive mechanical anomaly detection on high-density server fan arrays and power delivery units using acoustic frequency spectra and spectrogram classification.",
    keyFindings: [
      "Classifies spectrogram harmonic shifts on high-density rack fan arrays and PSUs.",
      "Predicts early bearing and cooling degradation non-invasively without hardware taps.",
      "Enables scheduled rack maintenance weeks prior to thermal shutdown.",
    ],
    bibtex: `@article{ahmad_acoustic_maintenance_zen19229515,
  author    = {Mustaquim Ahmad},
  title     = {Leveraging Acoustic Side-Channel Analysis for Predictive Hardware Maintenance},
  year      = {2026},
  publisher = {Zenodo},
  doi       = {10.5281/zenodo.19229515},
  url       = {https://doi.org/10.5281/zenodo.19229515}
}`,
    url: "https://doi.org/10.5281/zenodo.19229515",
    doi: "10.5281/zenodo.19229515",
  },
];

export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: "cert-google-cyber",
    title: "Google Cybersecurity Professional",
    issuer: "Google / Coursera",
    image: "/assets/certs/1.jpg",
    verifyUrl: "https://coursera.org/share/60f93621427ee9ccee9f808a93ec49b4",
    credentialId: "Google-Cyber-2024",
    year: "2024",
    accentColor: "#6ee7b7",
    badgeTag: "Defensive SecOps",
  },
  {
    id: "cert-google-it",
    title: "Google IT Support Professional",
    issuer: "Google / Coursera",
    image: "/assets/certs/2.jpg",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/XZBH7T60J6EZ",
    credentialId: "XZBH7T60J6EZ",
    year: "2023",
    accentColor: "#e5c17a",
    badgeTag: "Enterprise IT Support",
  },
  {
    id: "cert-ibm-data",
    title: "Data Analysis & Visualization Specialization",
    issuer: "IBM / Coursera",
    image: "/assets/certs/3.jpg",
    verifyUrl:
      "https://www.coursera.org/account/accomplishments/specialization/certificate/5PCWJJ5KCDXG",
    credentialId: "5PCWJJ5KCDXG",
    year: "2024",
    accentColor: "#38bdf8",
    badgeTag: "Data & Analytics",
  },
  {
    id: "cert-mikrotik",
    title: "Certified Network Associate (MTCNA)",
    issuer: "MikroTik",
    image: "/assets/certs/4.png",
    verifyUrl:
      "https://udemy-certificate.s3.amazonaws.com/pdf/UC-3ce00936-8bee-4492-8a79-115b9e7a1209.pdf",
    credentialId: "UC-3ce00936-8bee-4492",
    year: "2023",
    accentColor: "#e5c17a",
    badgeTag: "RouterOS & Dual-WAN",
  },
  {
    id: "cert-comptia",
    title: "CompTIA A+ Core Specialist",
    issuer: "CompTIA",
    image: "/assets/certs/5.jpg",
    verifyUrl: "https://www.comptia.org/certifications/a",
    credentialId: "CompTIA-A-Core",
    year: "2023",
    accentColor: "#6ee7b7",
    badgeTag: "Hardware & Systems",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title:
      "Zero-Trust Architecture in Clinical IT: Protecting Sensitive Patient Data",
    date: "March 2026",
    readTime: "6 min read",
    category: "Cybersecurity",
    excerpt:
      "How micro-segmentation and device identity isolation protect hospital environments from lateral ransomware propagation.",
    url: "#",
  },
  {
    id: "b2",
    title:
      "Automating Anomaly Detection with LSTM Models in Distributed Cloud Networks",
    date: "February 2026",
    readTime: "8 min read",
    category: "AIOps",
    excerpt:
      "A practical deep dive into training recurrent neural network autoencoders on time-series telemetry streams.",
    url: "#",
  },
  {
    id: "b3",
    title: "Hardening Linux Bastion Hosts: Preventing SSH Brute-Force Attacks",
    date: "January 2026",
    readTime: "5 min read",
    category: "DevSecOps",
    excerpt:
      "Step-by-step techniques for automated jail triggers, rate limiting, and behavioral packet logging on gateway servers.",
    url: "#",
  },
];

export const PRODUCTS_LIST: ProductItem[] = [
  {
    id: "p1",
    title: "SSH Sentinel Alert Pro",
    tagline: "Automated Real-Time Intrusion Prevention",
    description:
      "Autonomous host defensive daemon that analyzes journal logs, drops malicious CIDR subnets, and dispatches webhook alerts.",
    status: "Production",
    tags: ["Python", "Linux", "Security Daemon"],
    url: "https://github.com/mustaquim-ms/SSH-Sentinel-Alert",
  },
  {
    id: "p2",
    title: "OctaGuard Peripheral Shield",
    tagline: "Zero-Trust USB & Hardware Sentry",
    description:
      "Hardware sentry software enforcing strict cryptographic whitelist rules on USB Mass Storage devices and unauthorized peripherals.",
    status: "Production",
    tags: ["Next.js", "Daemon", "Hardware Policy"],
    url: "#",
  },
  {
    id: "p3",
    title: "OmniStream Mesh TV",
    tagline: "Multi-Display Low-Latency Signage Grid",
    description:
      "Synchronized multi-cast display controller for digital hospital boards and corporate lobbies with central schedule manager.",
    status: "Production",
    tags: ["FFmpeg", "Python", "Broadcasting"],
    url: "#",
  },
];
