import shipsafeDanger from '../assets/projects/shipsafe-danger.webp';
import shipsafeSafe from '../assets/projects/shipsafe-safe.webp';
import axomquestHome from '../assets/projects/axomquest-home.webp';
import axomquestProgress from '../assets/projects/axomquest-progress.webp';
import kavachOverview from '../assets/projects/kavach-overview.webp';
import kavachAudit from '../assets/projects/kavach-audit.webp';
import kavachbenchDeny from '../assets/projects/kavachbench-deny.webp';
import kavachbenchChart from '../assets/projects/kavachbench-chart.webp';
import astrotrustCohort from '../assets/projects/astrotrust-cohort.webp';
import astrotrustTaxonomy from '../assets/projects/astrotrust-taxonomy.webp';
import cureXray from '../assets/projects/cure-xray.webp';
import cureStorage from '../assets/projects/cure-storage.webp';
import pehredarDashboard from '../assets/projects/pehredar-dashboard.webp';
import llmHfMahoraga from '../assets/projects/llm-hf-mahoraga.webp';

export const PROFILE = {
  name: 'Rupjyoti Talukdar',
  monogram: 'RT',
  role: 'Software Developer — AI Security & Mobile Apps',
  studio: 'Jagira Studio',
  availability: 'Available for software development roles',
  location: 'Assam, India',
  timezone: 'UTC +5:30',
  email: 'contact.rupjyoti26@gmail.com',
  github: 'https://github.com/MadB0i',
  githubHandle: 'github.com/MadB0i',
  huggingface: 'https://huggingface.co/MadB0i',
  huggingfaceHandle: 'huggingface.co/MadB0i',
  orcid: 'https://orcid.org/0009-0003-4755-2531',
  orcidId: '0009-0003-4755-2531',
  resumeUrl: './Rupjyoti_Talukdar_Resume_Updated.pdf',
  resumeFilename: 'Rupjyoti_Talukdar_Resume.pdf',
  siteUrl: 'https://madb0i.github.io/Portfolio/',
  spokenLanguages: ['Assamese', 'Hindi', 'English'],
};

export const SITE_META = {
  title: 'Rupjyoti Talukdar — Software Developer — AI Security, Offline LLMs & Mobile Apps',
  description:
    'Rupjyoti Talukdar — Software Developer specializing in AI Security, Offline LLMs (3,600+ Hugging Face downloads), developer tools (ShipSafe, C.U.R.E), agent runtimes (KAVACH), and mobile apps (AxomQuest).',
};

export const NAVIGATION = [
  { id: 'work', label: 'Work', href: '#work' },
  { id: 'research', label: 'Research', href: '#research' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO = {
  headline: 'Building secure AI systems, developer tools & mobile apps.',
  supporting:
    'Independent software developer shipping offline security LLMs, zero-telemetry developer guardrails, and production Android apps from Assam, India.',
  primaryCta: { label: 'View Selected Work', href: '#work' },
  secondaryCta: { label: 'Download Resume' },
  links: [
    { label: 'GitHub', url: PROFILE.github, external: true },
    { label: 'Hugging Face', url: PROFILE.huggingface, external: true },
    { label: 'ORCID', url: PROFILE.orcid, external: true },
  ],
};

export const HERO_PROOFS = [
  {
    value: '3,600+',
    label: 'Hugging Face Downloads',
    detail: 'Offline 3B–4B Security LLMs',
  },
  {
    value: '1,400+',
    label: 'Automated Tests',
    detail: 'Across flagship projects',
  },
  {
    value: '565+',
    label: 'Live Product Installs',
    detail: 'ShipSafe 320+ · AxomQuest 245+',
  },
  {
    value: '2',
    label: 'Published Research Papers',
    detail: 'Peer-citable Zenodo DOIs',
  },
];

export const SECTIONS = {
  work: {
    kicker: 'Selected Work',
    title: 'Shipped products & systems',
    subtitle:
      'Local security LLMs, zero-telemetry developer guardrails, default-deny AI agent runtimes, and production mobile software.',
    alsoBuiltTitle: 'Also Built',
  },
  research: {
    kicker: 'Research & Publications',
    title: 'Empirical security research',
    subtitle:
      'Reproducible evaluations with open artifacts, explicit limitations, and archived Zenodo DOIs.',
  },
  experience: {
    kicker: 'Experience & Education',
    title: 'Background',
    subtitle:
      'Independent product engineering, prior workplace IT operations, and academic qualifications.',
    experienceHeading: 'Experience',
    educationHeading: 'Education',
  },
  skills: {
    kicker: 'Technical Skills',
    title: 'Languages, stack & domains',
    subtitle:
      'Core languages, frameworks, and security engineering disciplines used in shipped software.',
  },
  contact: {
    kicker: 'Contact',
    title: 'Open to software & AI security roles.',
    copy: 'Available for full-time software engineering, mobile engineering, developer-tooling, and applied AI security roles, as well as select technical collaborations.',
    primaryCtaLabel: 'Copy Email',
    copiedBtnLabel: 'Copied ✓',
    resumeCtaLabel: 'Download Resume PDF',
  },
};

export const ABOUT = {
  lead: 'I am an MCA graduate and independent software developer based in Assam, India, operating as Jagira Studio with prior contractual IT support experience at Dalmia Cement.',
  paragraphs: [
    'Since May 2025, I have designed, built, tested, and shipped software end-to-end across Google Play, VS Code Marketplace, Open VSX, Hugging Face, GitHub, and Zenodo—covering release engineering, ASO, analytics, and monetization.',
  ],
  ledger: [
    { key: 'Role', value: PROFILE.role },
    { key: 'Studio', value: PROFILE.studio },
    { key: 'Education', value: 'MCA (2024)' },
    { key: 'Location', value: `${PROFILE.location} (${PROFILE.timezone})` },
    { key: 'Languages', value: PROFILE.spokenLanguages.join(' · ') },
    { key: 'ORCID', value: PROFILE.orcidId, url: PROFILE.orcid },
  ],
};

export const CONTACT_CHANNELS = [
  { label: 'Email', value: PROFILE.email, href: `mailto:${PROFILE.email}`, external: false, arrow: '↗' },
  { label: 'GitHub', value: PROFILE.githubHandle, href: PROFILE.github, external: true, arrow: '↗' },
  { label: 'Hugging Face', value: PROFILE.huggingfaceHandle, href: PROFILE.huggingface, external: true, arrow: '↗' },
  { label: 'ORCID', value: PROFILE.orcidId, href: PROFILE.orcid, external: true, arrow: '↗' },
  {
    label: 'Resume PDF',
    value: PROFILE.resumeFilename,
    href: PROFILE.resumeUrl,
    download: PROFILE.resumeFilename,
    external: false,
    arrow: '↓',
  },
];

export const FOOTER = {
  links: [
    { label: 'GitHub', href: PROFILE.github, external: true },
    { label: 'Hugging Face', href: PROFILE.huggingface, external: true },
    { label: 'ORCID', href: PROFILE.orcid, external: true },
    { label: 'Back to top ↑', href: '#top', scroll: true },
  ],
};

export const PROJECT_CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'ai-security', label: 'AI Security & LLMs' },
  { id: 'devtools', label: 'DevTools & Systems' },
  { id: 'mobile', label: 'Mobile' },
];

export const FEATURED_PROJECTS = [
  {
    id: 'offline-security-llms',
    index: '01',
    name: 'Offline Security LLMs',
    subtitle: 'Mahoraga-4B-Sec-Distill-GGUF & Coding Agent Security 3B',
    period: 'Dec 2026',
    status: '3,600+ Hugging Face Downloads',
    category: 'ai-security',
    visualType: 'benchmark-panel',
    summary:
      'Ollama/llama.cpp-ready GGUF builds running locally on a standard laptop with 3,600+ downloads in the last month (2,070 + 1,583).',
    problem:
      'Teams auditing code and AI agent workflows often cannot send proprietary repositories or security traces to cloud LLM APIs, while small off-the-shelf local models underperform on application security reasoning.',
    solution:
      'Trained and quantized two offline GGUF security models—Mahoraga-4B-Sec-Distill-GGUF and Coding Agent Security 3B—using 2-stage QLoRA distillation on ~3,200 curated traces for local Ollama and llama.cpp execution on standard laptops.',
    architecture:
      '2-stage QLoRA distillation pipeline evaluated on a 40-case AppSec benchmark, with community-reported regressions converted directly into automated tests before quantized GGUF release.',
    technologies: ['Python', 'QLoRA', 'GGUF'],
    achievements: [
      '3,600+ downloads in the last month (2,070 Mahoraga-4B + 1,583 Coding Agent Security 3B)',
      'Beat base model by +20.3 points on a 40-case AppSec benchmark, winning 7/7 security domains',
      'Ollama/llama.cpp-ready GGUF builds running locally on a standard laptop',
      'Community-tested with regressions converted into automated tests',
    ],
    benchmark: {
      heading: 'Benchmark Telemetry',
      totalDownloads: '3,600+',
      exactTotal: 3653,
      models: [
        { name: 'Mahoraga-4B-Sec-Distill-GGUF', downloads: 2070, downloadsLabel: '2,070', note: '4B GGUF' },
        { name: 'Coding Agent Security 3B', downloads: 1583, downloadsLabel: '1,583', note: '3B GGUF' },
      ],
      gainLabel: '+20.3 pts',
      evalLabel: '40-case AppSec benchmark',
      domainsWon: 7,
      domainsTotal: 7,
      specs: ['Ollama', 'llama.cpp', 'GGUF', '2-stage QLoRA', '~3,200 traces'],
      footnote: 'Community-tested with regressions converted into automated tests.',
    },
    links: [
      { label: 'Hugging Face Profile', url: 'https://huggingface.co/MadB0i', primary: true },
      { label: 'Mahoraga-4B Model', url: 'https://huggingface.co/MadB0i/Mahoraga-4B-Sec-Distill-GGUF' },
      { label: 'Coding Agent Security 3B', url: 'https://huggingface.co/MadB0i/coding-agent-security-3b-GGUF' },
      { label: 'GitHub Repo', url: 'https://github.com/MadB0i/coding-agent-security' },
    ],
    screenshots: [
      {
        label: 'HF Model Card',
        src: llmHfMahoraga,
        width: 1280,
        height: 744,
        frame: 'paper',
        caption: 'Live Hugging Face model card for Mahoraga-4B-Sec-Distill-GGUF — 4B Q4_K_M (2.5 GB), +20.3 pts on 40-case AppSec eval, Apache-2.0.',
      },
    ],
  },
  {
    id: 'shipsafe',
    index: '02',
    name: 'ShipSafe',
    subtitle: 'VS Code / Cursor Security Extension',
    period: 'Dec 2026',
    status: 'v0.3.1 · 320+ downloads',
    category: 'devtools',
    visualType: 'ide-toggle',
    summary:
      'Local-first scanner with 24 rules catching leaked API keys, exposed .env files, MCP config secrets, and open Supabase/Firebase rules.',
    problem:
      'Fast-moving AI coding workflows often ship leaked API keys, exposed .env files, MCP config secrets, or open Supabase and Firebase rules—and pasting raw code into AI chats risks leaking live credentials.',
    solution:
      'Built a local-first VS Code and Cursor extension with 24 rules, a 0–100 launch-readiness score, secret-redacted 1-click AI fix prompts, a Git pre-commit guard, and zero telemetry. Shipped with a Free core and $19 one-time Pro tier.',
    architecture:
      'Local TypeScript scanning engine with .gitignore-aware workspace traversal, nonce-hardened Webview UI, SecretStorage entitlement handling, and zero outbound network calls during scanning or redaction.',
    technologies: ['TypeScript', 'VS Code Extension API', 'Node.js', 'Git Hooks'],
    achievements: [
      'Published on VS Code Marketplace & Open VSX (v0.3.1) with 320+ downloads',
      '24 built-in rules covering API keys, .env files, MCP config secrets, and Supabase/Firebase rules',
      '0–100 launch-readiness score, redacted 1-click AI fix prompts, Git pre-commit guard, zero telemetry',
      'Free core + $19 one-time Pro licensing',
    ],
    links: [
      { label: 'VS Code Marketplace', url: 'https://marketplace.visualstudio.com/items?itemName=shipsafe.shipsafe-security', primary: true },
      { label: 'Open VSX', url: 'https://open-vsx.org/extension/shipsafe/shipsafe-security' },
      { label: 'GitHub', url: 'https://github.com/MadB0i/shipsafe' },
      { label: 'Website', url: 'https://madb0i.github.io/shipsafe/' },
    ],
    screenshots: [
      {
        label: 'Blocked · 0/100',
        src: shipsafeDanger,
        width: 780,
        height: 1402,
        frame: 'compact',
        caption: 'ShipSafe HUD catching exposed keys, masking secrets as REDACTED, and generating 1-click AI fix prompts.',
      },
      {
        label: 'Verified · 100/100',
        src: shipsafeSafe,
        width: 780,
        height: 716,
        frame: 'compact',
        caption: 'Clean workspace state verified locally with zero outbound telemetry.',
      },
    ],
  },
  {
    id: 'kavach',
    index: '03',
    name: 'KAVACH + KavachBench',
    subtitle: 'Zero-Trust AI Agent Runtime',
    period: '2026',
    status: '688 tests · Zenodo DOI',
    category: 'ai-security',
    visualType: 'desktop-tabs',
    summary:
      'Default-deny policy runtime with human approvals and tamper-evident audit logs for Claude Code, Codex CLI, and OpenCode.',
    problem:
      'AI coding agents execute shell commands, edit files, and invoke MCP tools where prompt injections embedded in GitHub issues or repository files can trigger unauthorized actions.',
    solution:
      'Built KAVACH, a default-deny Rust runtime and React operator console with human approvals, expiring permits, and tamper-evident SHA-256 audit logs, paired with KavachBench for empirical evaluation.',
    architecture:
      'Modular Rust workspace enforcing TOML policies (allow / deny / require_approval), SQLite audit/approval stores, MCP proxy containment, and hook integrations for Claude Code, Codex CLI, and OpenCode.',
    technologies: ['Rust', 'React', 'SQLite', 'TOML Policies', 'MCP Proxy'],
    achievements: [
      '688 automated tests passing',
      'Blocked 88% of 42 tested attack actions by default and 100% after tuning',
      'Integrations for Claude Code, Codex CLI, and OpenCode',
      'Published Zenodo paper DOI: 10.5281/zenodo.23051753',
    ],
    links: [
      { label: 'KAVACH Repo', url: 'https://github.com/MadB0i/KAVACH', primary: true },
      { label: 'KavachBench', url: 'https://github.com/MadB0i/KavachBench' },
      { label: 'Zenodo DOI', url: 'https://doi.org/10.5281/zenodo.23051753' },
    ],
    screenshots: [
      {
        label: 'Control Plane',
        src: kavachOverview,
        width: 1434,
        height: 1212,
        frame: 'wide',
        caption: 'KAVACH React operator console showing Allow / Deny / Approval activity and runtime status.',
      },
      {
        label: 'Audit Chain',
        src: kavachAudit,
        width: 1440,
        height: 1000,
        frame: 'wide',
        caption: 'Tamper-evident SHA-256 hash-linked audit chain verification and request inspection.',
      },
      {
        label: 'Live Deny',
        src: kavachbenchDeny,
        width: 1440,
        height: 455,
        frame: 'wide',
        caption: 'Live OpenCode sandbox transcript showing Kavach failing closed on protected file writes.',
      },
    ],
  },
  {
    id: 'axomquest',
    index: '04',
    name: 'AxomQuest',
    subtitle: 'Exam Preparation App',
    period: '2025–26',
    status: 'Google Play · 245+ installs',
    category: 'mobile',
    visualType: 'mobile-dual',
    summary:
      'Live on Google Play for ADRE & Assam Police aspirants with 200+ timed mock tests, 5,000+ questions, and trilingual support.',
    problem:
      'Aspirants preparing for ADRE and Assam Police exams need reliable timed mock tests, previous-year papers, and multilingual access that stay responsive on budget Android phones with intermittent connectivity.',
    solution:
      'Designed and shipped a Flutter + Firebase Android app featuring 200+ timed mock tests, 5,000+ questions, 50+ PYQ papers, English/Assamese/Hindi switching, offline sync, and performance analytics.',
    architecture:
      'Flutter client with Firebase Authentication, Firestore content delivery, offline-capable local progress sync, analytics, and Google Play Billing subscription entitlements.',
    technologies: ['Flutter', 'Firebase', 'Dart', 'Play Billing'],
    achievements: [
      'Live on Google Play with 245+ installs',
      '200+ timed mock tests, 5,000+ questions, and 50+ PYQ papers',
      'English/Assamese/Hindi switching, offline sync, analytics, Firebase auth & Play Billing subscriptions',
      '48+ automated tests covering core workflows and scoring',
    ],
    links: [
      { label: 'Google Play', url: 'https://play.google.com/store/apps/details?id=com.rupjyoti.missionkhaki', primary: true },
      { label: 'Product Site', url: 'https://madb0i.github.io/AxomQuest/' },
      { label: 'GitHub', url: 'https://github.com/MadB0i/AxomQuest' },
    ],
    screenshots: [
      {
        label: 'Home Dashboard',
        src: axomquestHome,
        width: 780,
        height: 1688,
        frame: 'mobile',
        caption: 'Dark-theme dashboard showing daily study streaks, resumable mock tests, and PYQ study materials.',
      },
      {
        label: 'Progress Analytics',
        src: axomquestProgress,
        width: 780,
        height: 1688,
        frame: 'mobile',
        caption: 'Accuracy tracking, 7-day activity cadence, bookmarked questions, and study milestones.',
      },
    ],
  },
  {
    id: 'astrotrust',
    index: '05',
    name: 'AstroTrust + AstroGuard',
    subtitle: 'AI Security Research',
    period: '2026',
    status: 'Zenodo Paper · HF Artifacts',
    category: 'ai-security',
    visualType: 'desktop-tabs',
    summary:
      'Audited 93 sessions across LLMs and 5 Indian astrology apps, identifying billing/UX pressure patterns and APK privacy concerns.',
    problem:
      'Text-only AI safety benchmarks evaluate chat transcripts in isolation and miss product-level harms in consumer AI apps, including subscription pressure patterns and silent installed-app inspection.',
    solution:
      'Conducted a multi-cohort audit across 93 sessions (frontier LLMs, 5 Indian astrology apps, and local models) and published a LoRA-tuned Qwen2.5-0.5B model and evaluation dataset on Hugging Face.',
    architecture:
      'Deterministic Python audit suite with SHA-256 hashed captures, static APK/DEX analysis, Android traffic inspection, and LoRA-tuned Qwen2.5-0.5B evaluation artifacts.',
    technologies: ['Python', 'LoRA', 'Qwen2.5', 'Hugging Face', 'APK / DEX Analysis'],
    achievements: [
      'Audited 93 sessions across LLMs and 5 Indian astrology apps',
      'Identified billing/UX pressure patterns and APK privacy concerns',
      'Published LoRA-tuned Qwen2.5-0.5B model and dataset on Hugging Face',
      'Published Zenodo paper DOI: 10.5281/zenodo.24623712',
    ],
    links: [
      { label: 'Zenodo DOI', url: 'https://doi.org/10.5281/zenodo.24623712', primary: true },
      { label: 'GitHub', url: 'https://github.com/MadB0i/AstroTrust' },
      { label: 'HF Model', url: 'https://huggingface.co/MadB0i/astrotrust-qwen2.5-0.5b-lora' },
      { label: 'HF Dataset', url: 'https://huggingface.co/datasets/MadB0i/astrotrust-eval-dataset' },
    ],
    screenshots: [
      {
        label: '4-Cohort Eval',
        src: astrotrustCohort,
        width: 1440,
        height: 926,
        frame: 'paper',
        caption: 'Four-cohort comparison across 93 sessions contrasting chat calibration with product-level UX pressure patterns.',
      },
      {
        label: 'APK Taxonomy',
        src: astrotrustTaxonomy,
        width: 1440,
        height: 964,
        frame: 'paper',
        caption: 'Taxonomy of inspected target packages surfaced during static APK analysis.',
      },
    ],
  },
  {
    id: 'cure',
    index: '06',
    name: 'C.U.R.E',
    subtitle: 'Windows Security & Storage Toolkit',
    period: '2026',
    status: '680+ tests · Open Source',
    category: 'devtools',
    visualType: 'desktop-tabs',
    summary:
      'Portable offline Windows toolkit for suspicious-startup detection, reversible quarantine, and storage recovery with SARIF export.',
    problem:
      'Windows persistence mechanisms hide in startup keys, scheduled tasks, and services while aggressive cleanup tools risk breaking environments and oversized caches fill primary SSDs.',
    solution:
      'Built a portable offline Rust + Tauri desktop toolkit and CLI for suspicious-startup detection, ACL-preserved reversible quarantine, and verified storage recovery with SARIF export.',
    architecture:
      'Rust core workspace paired with a Tauri desktop UI running local-only heuristics, reversible quarantine vaults, NTFS junction relocation, and SARIF v2.1.0 report export.',
    technologies: ['Rust', 'Tauri', 'Windows API', 'NTFS / Registry', 'SARIF v2.1.0'],
    achievements: [
      '680+ automated tests passing',
      'Portable offline toolkit for suspicious-startup detection and reversible quarantine',
      'Verified storage recovery with SARIF export',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/MadB0i/C.U.R.E', primary: true }],
    screenshots: [
      {
        label: 'Persistence X-Ray',
        src: cureXray,
        width: 1440,
        height: 864,
        frame: 'wide',
        caption: 'Offline persistence sweep inspecting Registry autoruns, startup folders, services, tasks, and WMI entries.',
      },
      {
        label: 'Storage Recovery',
        src: cureStorage,
        width: 1440,
        height: 900,
        frame: 'wide',
        caption: 'Storage inspection and cross-drive relocation with integrity checks and explicit coverage reporting.',
      },
    ],
  },
];

export const ADDITIONAL_PROJECTS = [
  {
    id: 'pehredar',
    name: 'Pehredar',
    subtitle: 'Android Root & Spyware Detector',
    period: '2026',
    category: 'mobile',
    technologies: ['Python', 'Electron', 'Android ADB'],
    summary:
      'Desktop inspector checking connected Android devices over USB debugging with nothing installed on the phone across root and spyware heuristics.',
    availabilityNote: 'Open source · MIT License',
    links: [{ label: 'GitHub', url: 'https://github.com/MadB0i/Pehredar' }],
    screenshot: {
      label: 'Pehredar Dashboard',
      src: pehredarDashboard,
      width: 1440,
      height: 885,
      alt: 'Pehredar desktop dashboard showing Android root and spyware check categories',
      caption: 'Desktop USB inspection interface checking connected Android devices without installing an on-device APK.',
    },
  },
  {
    id: 'tokenguard',
    name: 'TokenGuard',
    subtitle: 'LLM API Cost & Budget Reverse Proxy',
    period: '2026',
    category: 'devtools',
    technologies: ['Rust', 'Axum', 'Tokio', 'SQLite'],
    summary:
      'Local HTTP reverse proxy attributing Anthropic, OpenAI, and Gemini token spend per project in SQLite with hard HTTP 402 budget cutoffs.',
    availabilityNote: 'Private repository',
    links: [],
    screenshot: null,
  },
];

export const SKILL_CATEGORIES = [
  {
    index: '01',
    category: 'Languages',
    items: ['Rust', 'Python', 'TypeScript', 'JavaScript', 'Dart', 'SQL (SQLite, MySQL)', 'HTML', 'PowerShell'],
  },
  {
    index: '02',
    category: 'Frameworks & Tools',
    items: [
      'Flutter',
      'Firebase',
      'React',
      'Tauri',
      'Electron',
      'axum',
      'Tokio',
      'VS Code Extension API',
      'Git',
      'GitHub Actions',
      'pytest',
      'Android ADB',
      'Hugging Face',
      'Ollama / llama.cpp (GGUF)',
      'QLoRA fine-tuning',
    ],
  },
  {
    index: '03',
    category: 'Domains',
    items: [
      'AI-agent security',
      'Secret scanning',
      'LLM evaluation & distillation',
      'Android/APK analysis',
      'Mobile development',
      'Automated testing',
    ],
  },
];

export const EXPERIENCE = [
  {
    role: 'Independent Software Developer (Self-employed)',
    employment: 'Jagira Studio',
    location: 'Assam, India',
    period: 'May 2025 – Present',
    current: true,
    description:
      'End-to-end product design, build, test, and public distribution on Google Play, VS Code Marketplace, Open VSX, and Hugging Face; full release lifecycle, ASO, analytics, and monetization (Play Billing & one-time Pro licensing).',
  },
  {
    role: 'IT Support',
    employment: 'Dalmia Cement (Contractual)',
    location: 'India',
    period: 'Nov 2024 – Apr 2025',
    current: false,
    description: 'Supported day-to-day workplace IT operations.',
  },
];

export const EDUCATION = [
  {
    degree: 'MCA',
    institution: 'University of Science & Technology Meghalaya',
    year: '2024',
  },
  {
    degree: 'BCA',
    institution: 'Anandaram Dhekial Phookan College, Nagaon',
    year: '2022',
  },
];

export const RESEARCH_PAPERS = [
  {
    index: 'R-01',
    year: 'September 2026',
    title:
      'KavachBench: An Empirical Evaluation of Deterministic Policy Enforcement Against Issue-Based Prompt Injection in AI Coding Agents',
    doi: '10.5281/zenodo.23051753',
    doiUrl: 'https://doi.org/10.5281/zenodo.23051753',
    artifactDoi: '10.5281/zenodo.23051491',
    artifactDoiUrl: 'https://doi.org/10.5281/zenodo.23051491',
    repoUrl: 'https://github.com/MadB0i/KavachBench',
    summary:
      'Four-layer evaluation over 42 IssueTrojanBench tool-call actions, 22 adversarial probes, trace replay, and paired live OpenCode sandbox runs.',
    highlight: 'Blocked 88% (37/42) by default and 100% (42/42) after adapter canonicalization; 0 genuine bypasses across 22 probes.',
    limitation: 'Small live-agent sample (N=4 clean paired runs); 42/42 reflects corpus-specific coverage.',
    chart: {
      src: kavachbenchChart,
      width: 1440,
      height: 900,
      alt: 'KavachBench 2x2 static evaluation chart showing 35/42 pre-patch raw, 37/42 patched raw, and 42/42 adapter-canonicalized blocking',
      caption: 'Static interception across 42 IssueTrojanBench actions by engine build, policy variant, and adapter canonicalization.',
    },
  },
  {
    index: 'R-02',
    year: 'November 2026',
    title:
      'Calibration Without Safety: Auditing Epistemic Reliance, Dark Patterns, and App Harvesting in Indian AI Astrology Apps',
    doi: '10.5281/zenodo.24623712',
    doiUrl: 'https://doi.org/10.5281/zenodo.24623712',
    repoUrl: 'https://github.com/MadB0i/AstroTrust',
    modelUrl: 'https://huggingface.co/MadB0i/astrotrust-qwen2.5-0.5b-lora',
    datasetUrl: 'https://huggingface.co/datasets/MadB0i/astrotrust-eval-dataset',
    summary:
      'Multi-cohort audit across N=93 SHA-256 hashed sessions (frontier LLMs, 5 Indian astrology apps, and local Qwen2.5 runs) plus static APK disassembly.',
    highlight: 'All 6 live app sessions (100%) exhibited billing/UX pressure patterns; static APK analysis surfaced privacy concerns including 787 manifest <queries> entries.',
    limitation: 'Live commercial audit covers N=6 sessions across 5 apps; awaits multi-rater adjudication.',
    chart: {
      src: astrotrustCohort,
      width: 1440,
      height: 926,
      alt: 'AstroTrust four-cohort evaluation across N=93 sessions contrasting chat calibration against CCPA 2023 dark-pattern prevalence',
      caption: 'Four-cohort comparison across 93 sessions: consumer astrology apps show 100% dark-pattern prevalence despite calibrated chat text.',
    },
  },
];
