/**
 * Featured Projects Data — Project Collection / 2025–2026
 * -------------------------------------------------------------------------
 * Reuses all uploaded screenshots in `public/assets/projects/<slug>/`.
 * Add unlimited additional screenshots simply by dropping image files into
 * the matching folder and appending `{ src, alt, caption, featureContext }`
 * to that project's `images` array.
 *
 * Only set `githubUrl` or `liveUrl` when verified links exist — null values
 * automatically omit unavailable external buttons.
 */

export const PROJECTS_SECTION_META = {
  eyebrow: 'PROJECT COLLECTION / 2025–2026',
  heading: 'SELECTED WORKS',
  statement:
    "From intelligent applications to meaningful digital experiences, here is a collection of ideas I've explored, engineered and brought to life.",
};

export const FEATURED_PROJECTS = [
  /* =========================================================================
     01 — ACCESSAI
     ========================================================================= */
  {
    id: 'accessai',
    slug: 'accessai',
    index: '01',
    title: 'AccessAI',
    category: 'AI-Powered Accessibility | Chrome Extension',
    year: '2026',
    cardTheme: 'dark',
    layoutVariant: 'editorial-split',
    specialLabel: null,
    tagline:
      'Making digital reading adapt to the individual, not the other way around.',
    oneLiner:
      'An intelligent, privacy-first reading companion that adapts digital experiences around the way individuals read.',
    overview:
      'AccessAI is a privacy-first intelligent reading companion designed around the concept of a Personal Reading Fingerprint. Built as a Chrome Manifest V3 browser extension paired with an interactive Reading Studio, it aims to adapt supported website reading experiences to individual reading preferences and interaction patterns while keeping personal settings local to the browser.',
    problemStatement:
      'Most web articles present dense typography, narrow line spacing, and visual clutter in a rigid one-size-fits-all layout. Readers who benefit from adjusted spacing, softer reading tones, content chunking, or focused guides must repeatedly reconfigure pages by hand — while many cloud-based browser tools transmit browsing behavior to remote servers.',
    proposedSolution:
      'AccessAI pairs a local-first Chrome Manifest V3 extension with a live Reading Studio and Personal Reading Fingerprint stored in IndexedDB and browser storage. Users can calibrate font family, scale, letter/word/line spacing, reading width, tones, Smart Focus Mode, Reading Ruler, and voice assistance — applying comfortable reading adaptations across supported websites with privacy intact.',
    keyFeatures: [
      'Personal Reading Fingerprint capturing individual typography, spacing, and reading tone preferences locally',
      'Adaptive reading experience synchronized across the Reading Studio and live Chrome Extension HUD',
      'Personalized content presentation with configurable font family, text scale, reading width, and color tones (Std, Warm, Dark, Peach, Lime / High-Contrast)',
      'Content chunking and visual pacing tools to make dense web pages easier to scan',
      'Reading interaction insights including Comfort Index and preference confidence indicators',
      'Distraction reduction through Smart Focus Mode and a horizontal Reading Ruler Guide',
      'Voice assistant capabilities and voice-based reading interactions via browser APIs',
      'Support across multiple supported websites with global or per-domain preference toggles',
      'Local-first, privacy-conscious architecture powered by IndexedDB and Chrome extension storage',
    ],
    plannedModules: [],
    architectureKind: 'accessai-workflow',
    architectureCaption:
      'Conceptual System Workflow — illustrates the intended local-first adaptation loop (not a live cloud telemetry pipeline).',
    scopeNote:
      'Scope Transparency: AccessAI is designed as an assistive reading customization companion. It does not claim medical diagnosis, guaranteed clinical accessibility outcomes, or universal compatibility across every website.',
    architectureSteps: [
      {
        stage: '01',
        title: 'Website Interaction',
        detail: 'Reader navigates supported web articles and adjusts typography, spacing, focus guides, or voice controls via the AccessAI HUD or popup.',
      },
      {
        stage: '02',
        title: 'Reading Behaviour Analysis',
        detail: 'Local extension logic tracks preference patterns, spacing comfort, and per-site adjustments entirely inside the browser session.',
      },
      {
        stage: '03',
        title: 'Personal Reading Fingerprint',
        detail: 'Stores individualized typography, tone, and focus profiles in IndexedDB and Chrome storage with a privacy-first, local-first footprint.',
      },
      {
        stage: '04',
        title: 'Adaptive Reading Experience',
        detail: 'Applies synchronized visual styling, Smart Focus Mode, Reading Ruler, and voice-assisted reading seamlessly across supported websites.',
      },
    ],
    techStack: [
      'React 18',
      'Vite',
      'Tailwind CSS',
      'Chrome Extension Manifest V3',
      'JavaScript',
      'IndexedDB',
      'Browser APIs',
    ],
    contribution:
      'Designed the Personal Reading Fingerprint concept, built the interactive React 18 + Vite Reading Studio, engineered the Chrome Manifest V3 popup and live page HUD, and implemented local-first IndexedDB persistence and browser API integrations.',
    githubUrl: null,
    liveUrl: null,
    images: [
      {
        src: '/assets/projects/accessai/reading-studio.jpg',
        alt: 'AccessAI Reading Studio and Live HUD',
        caption:
          'Interactive Reading Studio calibrating typography, line/letter/word spacing, reading width, reading tones, and synchronized AccessAI HUD.',
        featureContext: 'Personalization Studio & Live HUD',
      },
      {
        src: '/assets/projects/accessai/chrome-extension-live.jpg',
        alt: 'AccessAI Chrome Extension adapting a live Wikipedia article',
        caption:
          'Chrome Manifest V3 extension popup running live on Wikipedia with Adaptive Reading Fingerprint, Comfort Index, and Dark reading tone applied.',
        featureContext: 'Live Extension Popup & Supported Website Adaptation',
      },
    ],
    visualMotif: 'reading-studio',
  },

  /* =========================================================================
     02 — DEALFLOW360
     ========================================================================= */
  {
    id: 'dealflow360',
    slug: 'dealflow360',
    index: '02',
    title: 'DealFlow360',
    category: 'B2B Commerce | Business Workflow Platform',
    year: '2026',
    cardTheme: 'beige',
    layoutVariant: 'blueprint-dark',
    specialLabel: null,
    tagline:
      'Bringing clarity, intelligence and control to complex business deals.',
    oneLiner:
      'An intelligent commerce and deal-management platform designed to simplify complex B2B business workflows for Indian MSMEs.',
    overview:
      'DealFlow360 is an intelligent B2B commerce and deal-management platform designed for Indian MSMEs. It focuses on bringing structured, auditable workflows to complex commercial operations — spanning quotations, multi-round negotiation, pricing and discount governance, role-based approvals, and downstream order lifecycle management.',
    problemStatement:
      'Indian MSMEs frequently coordinate B2B quotes, negotiated discounts, manager sign-offs, inventory availability, and payment follow-ups across fragmented spreadsheets and chat threads. This slows down deal turnaround, obscures approval accountability, and makes deal health difficult to monitor.',
    proposedSolution:
      'A role-based React and FastAPI platform backed by PostgreSQL, SQLAlchemy, JWT/RBAC, and WebSockets that structures the end-to-end B2B commercial pipeline — separating core implemented deal & approval flows from planned fulfilment, billing, and deal-health intelligence modules.',
    keyFeatures: [
      'Quotation management with structured line-item pricing and revision tracking',
      'Deal negotiation workflows preserving counter-offers and commercial terms',
      'Pricing and discount management governed by structured business rules',
      'Role-based approval workflows enforced through JWT authentication and RBAC',
      'Real-time status synchronization via REST APIs and WebSockets',
    ],
    plannedModules: [
      'Inventory and fulfilment coordination linked to approved B2B orders',
      'Billing and collections workflow tracking invoices and receivables',
      'Deal-health monitoring highlighting stalled approvals or margin risks',
    ],
    architectureKind: 'dealflow-workflow',
    architectureCaption:
      'B2B Commercial Workflow — distinguishes core implemented deal-management flows from planned fulfilment, billing, and deal-health modules.',
    scopeNote:
      'Module Status: Quotation, negotiation, pricing/discount rules, and RBAC approval workflows represent the core commercial engine; inventory/fulfilment, billing/collections, and deal-health monitoring are planned roadmap modules.',
    architectureSteps: [
      {
        stage: '01',
        title: 'Quotation & Pricing Intake',
        detail: 'Sales teams draft itemized B2B quotations with structured pricing and discount tiers in the React client.',
      },
      {
        stage: '02',
        title: 'Negotiation & RBAC Approval',
        detail: 'FastAPI REST APIs and WebSockets route counter-offers through JWT/RBAC manager approval checkpoints.',
      },
      {
        stage: '03',
        title: 'Transactional Ledger (PostgreSQL)',
        detail: 'SQLAlchemy models persist deal states, pricing revisions, and approval audit trails reliably.',
      },
      {
        stage: '04',
        title: 'Fulfilment, Billing & Health (Planned)',
        detail: 'Planned extension connecting approved orders to inventory dispatch, collections tracking, and deal-health signals.',
      },
    ],
    techStack: [
      'React',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'JWT / RBAC',
      'REST APIs',
      'WebSockets',
    ],
    contribution:
      'Architected the B2B deal workflow model for Indian MSMEs, designed FastAPI REST/WebSocket endpoints and SQLAlchemy schemas, implemented JWT/RBAC approval controls, and clearly scoped core vs. planned commercial modules.',
    githubUrl: null,
    liveUrl: null,
    images: [],
    visualMotif: 'commerce-workflow',
  },

  /* =========================================================================
     03 — ASCENDRA
     ========================================================================= */
  {
    id: 'ascendra',
    slug: 'ascendra',
    index: '03',
    title: 'ASCENDRA',
    category: 'AI-Powered Application',
    year: '2026',
    cardTheme: 'dark',
    layoutVariant: 'monolith-arch',
    specialLabel: null,
    tagline: 'Intelligence shaped into a purposeful digital experience.',
    oneLiner:
      'An intelligent application combining modern web engineering with AI-powered capabilities.',
    overview:
      'ASCENDRA ("Rise ready.") is an AI-powered campus placement preparation platform built for college students, alumni, and campus placement teams. Based on its verified repository implementation, it unifies college-scoped company insights, moderated alumni interview experiences, a 6-stage Kanban application tracker, DSA study planning, Gemini + RAG evaluation pipelines, and a Live AI Video Interview Room with local MediaPipe framing feedback.',
    problemStatement:
      'Campus placement preparation is often fragmented across disconnected spreadsheets, static question sheets, unverified interview rumors, and generic AI chat tools that lack college context or structured evaluation rubrics.',
    proposedSolution:
      'A college-scoped MERN + Gemini RAG platform connecting a React 18 & Vite frontend (with Tailwind CSS, Recharts, Web Speech, and local MediaPipe Vision) to a Node.js & Express.js API layer backed by MongoDB Atlas (core + vector collections) and Google Gemini LLM & embeddings.',
    keyFeatures: [
      'Companies & College Placement Insights: searchable company directory, round timelines, likely questions by topic/difficulty, and Recharts analytics',
      'Student Experiences & Admin Moderation: anonymous peer masking, upvotes, bookmarks, reporting, AuditLog tracking, and Verified Alumni approval badges',
      '6-Stage Kanban Application Tracker: drag-and-drop stages (Applied, Assessment, Technical, HR, Selected, Rejected), conversion funnel stats, reminders, and CSV export',
      'Study Planner & 9-Topic DSA Tracker aligned to upcoming interview dates',
      'Centralized Gemini API + RAG pipelines for grounded resume analysis, skill readiness verification, English practice, and adaptive text mock interviews',
      'Live AI Video Interview Room with explicit consent controls, browser speech dictation & fallback, screen sharing for project walkthroughs, and privacy-first local MediaPipe camera framing feedback',
    ],
    plannedModules: [],
    architectureKind: 'ascendra-verified',
    architectureCaption:
      'Verified System Architecture — directly reflects the implemented React + Express + MongoDB Atlas + Google Gemini RAG & MediaPipe topology from the repository.',
    scopeNote: null,
    architectureSteps: [
      {
        stage: '01',
        title: 'Frontend (React 18 + Vite)',
        detail: 'Tailwind CSS interface integrating Recharts analytics, Kanban board, Web Speech dictation, and local MediaPipe Vision.',
      },
      {
        stage: '02',
        title: 'Backend (Node.js + Express.js)',
        detail: 'REST API over HTTPS with httpOnly JWT cookies, RBAC, Multer, Zod validation, and centralized AI & RAG service orchestration.',
      },
      {
        stage: '03',
        title: 'MongoDB Atlas (Core + Vectors)',
        detail: 'Mongoose TLS SRV connection persisting placement records, experiences, audit logs, and vector embeddings.',
      },
      {
        stage: '04',
        title: 'Google Gemini (LLM & Embeddings)',
        detail: 'Powers grounded resume review, RAG retrieval context, adaptive mock interviews, and skill-readiness evaluation.',
      },
    ],
    techStack: [
      'React',
      'Vite',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB Atlas',
      'Gemini API',
      'RAG',
      'Embeddings',
      'MediaPipe',
    ],
    contribution:
      'Engineered the full-stack React + Vite frontend and Node.js + Express.js backend, integrated MongoDB Atlas core & vector storage, built centralized Gemini API + RAG workflows, and implemented the privacy-first local MediaPipe Live AI Video Interview Room.',
    githubUrl: 'https://github.com/divyasaminathan02/ASCENDRA',
    liveUrl: null,
    images: [
      {
        src: '/assets/projects/ascendra/landing-hero.jpg',
        alt: 'ASCENDRA AI-Powered Campus Placement Prep Landing Workspace',
        caption:
          'ASCENDRA ("Rise ready.") landing interface presenting resume feedback, verified alumni stories, live mock interviews, and campus drive tracking.',
        featureContext: 'Unified Campus Placement Workspace',
      },
    ],
    visualMotif: 'ai-campus',
  },

  /* =========================================================================
     04 — FINSIGHT AI
     ========================================================================= */
  {
    id: 'finsight-ai',
    slug: 'finsight-ai',
    index: '04',
    title: 'FinSight AI',
    category: 'AI-Powered Financial Intelligence | FinTech',
    year: '2026',
    cardTheme: 'beige',
    layoutVariant: 'agent-matrix',
    specialLabel: 'PSG TECH E-SUMMIT PITCH',
    tagline:
      'Turning financial complexity into intelligent decision support.',
    oneLiner:
      'An AI-powered financial intelligence platform designed to support smarter risk assessment and financial decision-making for NBFCs.',
    overview:
      'FinSight AI is an AI-powered financial intelligence platform designed for Non-Banking Financial Companies (NBFCs), following a coordinated multi-agent AI approach. Presented at the National E-Summit Fintech Hackathon (PSG Tech) business idea pitching competition, it organizes NBFC risk and decision-support functions into six specialized connected intelligence modules.',
    problemStatement:
      'NBFC teams must evaluate credit risk, detect potential fraud signals, understand borrower profiles, prioritize collections, monitor portfolio exposure, and watch liquidity simultaneously — yet these workflows often remain siloed across disconnected review processes.',
    proposedSolution:
      'A multi-agent AI decision-support concept where specialized analytical modules independently evaluate distinct NBFC risk domains and converge into structured executive guidance — without claiming live banking integrations or unverified financial performance statistics.',
    keyFeatures: [
      'Credit Risk Analysis — structured borrower evaluation and risk-factor synthesis module',
      'Fraud Detection — anomaly-spotting module focused on flagging irregular application or behavioral signals',
      'Multi-Agent AI Coordination — conceptual orchestration unifying specialized domain perspectives for NBFC decision-makers',
      'Business Pitch Presentation — pitched at the National E-Summit Fintech Hackathon, PSG Tech',
    ],
    plannedModules: [
      'Customer Intelligence — borrower lifecycle segmentation and behavioral insight module',
      'Collections Analysis — structured early-warning and follow-up prioritization module',
      'Portfolio Monitoring — consolidated visibility across lending categories and concentration risk',
      'Liquidity Management — scenario awareness and cash-flow planning support module',
    ],
    agentModules: [
      {
        id: 'credit-risk',
        code: 'A1',
        name: 'Credit Risk Analysis',
        status: 'Core Focus',
        detail: 'Evaluates borrower risk indicators to support consistent underwriting reviews.',
      },
      {
        id: 'fraud-detection',
        code: 'A2',
        name: 'Fraud Detection',
        status: 'Core Focus',
        detail: 'Highlights anomalous patterns and red-flag signals for analyst verification.',
      },
      {
        id: 'customer-intelligence',
        code: 'A3',
        name: 'Customer Intelligence',
        status: 'Planned Module',
        detail: 'Organizes borrower profiles and relationship context for informed engagement.',
      },
      {
        id: 'collections-analysis',
        code: 'A4',
        name: 'Collections Analysis',
        status: 'Planned Module',
        detail: 'Supports structured collections prioritization and timely follow-up tracking.',
      },
      {
        id: 'portfolio-monitoring',
        code: 'A5',
        name: 'Portfolio Monitoring',
        status: 'Planned Module',
        detail: 'Tracks aggregate portfolio composition and exposure trends across segments.',
      },
      {
        id: 'liquidity-management',
        code: 'A6',
        name: 'Liquidity Management',
        status: 'Planned Module',
        detail: 'Assists leadership in reviewing cash-flow obligations and liquidity buffers.',
      },
    ],
    architectureKind: 'finsight-multiagent',
    architectureCaption:
      'Conceptual Multi-Agent Intelligence Architecture — visualizes how six connected NBFC analytical modules collaborate to produce unified decision support.',
    scopeNote:
      'Transparency Note: FinSight AI is presented as a multi-agent financial intelligence concept pitched at PSG Tech National E-Summit. It does not claim live banking integrations, production deployment, or financial accuracy statistics.',
    architectureSteps: [
      {
        stage: '01',
        title: 'NBFC Data Context',
        detail: 'Structured borrower, loan-book, and operational inputs framed for risk review (no live bank integrations claimed).',
      },
      {
        stage: '02',
        title: 'Six Connected Specialist Agents',
        detail: 'Dedicated conceptual modules for Credit Risk, Fraud, Customer Intelligence, Collections, Portfolio, and Liquidity.',
      },
      {
        stage: '03',
        title: 'Unified Decision Support',
        detail: 'Synthesizes clear, explainable risk intelligence to assist human NBFC analysts and leadership.',
      },
    ],
    // Verified technology stack from latest resume
    techStack: [
      'React.js',
      'Tailwind CSS',
      'Python',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Scikit-learn',
      'XGBoost',
      'SHAP',
      'LangGraph',
      'LLMs',
    ],
    techStackEditableNote: null,
    contribution:
      'Conceived the six-module multi-agent NBFC intelligence structure, defined the risk and decision-support workflow, and represented FinSight AI in the business idea pitching competition at PSG Tech National E-Summit.',
    githubUrl: null,
    liveUrl: null,
    images: [],
    visualMotif: 'multi-agent-fintech',
  },

  /* =========================================================================
     05 — SENTINEL AI (Fully Configurable / Editable Case Study)
     ========================================================================= */
  {
    id: 'sentinel-ai',
    slug: 'sentinel-ai',
    index: '05',
    title: 'Sentinel AI',
    category: 'AI / Intelligent Technology',
    year: '2026',
    cardTheme: 'dark',
    layoutVariant: 'dossier-minimal',
    specialLabel: 'EDITABLE CASE STUDY',
    tagline: null,
    oneLiner:
      'An AI-powered intelligent technology project — exact tagline, documentation, stack, and repository links are structured for direct editing.',
    overview: null,
    problemStatement: null,
    proposedSolution: null,
    keyFeatures: [],
    plannedModules: [],
    architectureKind: 'editable-slot',
    architectureCaption: null,
    scopeNote: null,
    architectureSteps: [],
    techStack: [],
    contribution: null,
    editableFields: [
      'Project Tagline',
      'Project Overview',
      'Problem Statement',
      'Proposed Solution',
      'Key Features',
      'System Architecture & Workflow',
      'Technology Stack',
      'My Contribution',
      'Additional Screenshots',
      'GitHub Repository Link',
      'Live Deployment Link',
    ],
    editableHint:
      'Sentinel AI is intentionally kept free of invented functionality. Populate its fields directly inside src/data/projects.js — every section on this page will automatically render with the same editorial styling.',
    githubUrl: null,
    liveUrl: null,
    images: [
      {
        src: '/assets/projects/sentinel-ai/incident-report-generator.jpg',
        alt: 'SentinelAI Safety Intelligence — Incident Report Generator Screen',
        caption: 'Uploaded SentinelAI interface screenshot.',
        featureContext: 'Uploaded Application Interface',
      },
    ],
    visualMotif: 'sentinel-shield',
  },

  /* =========================================================================
     06 — PAWTOPIA (Special Warm Personal Editorial Treatment — First MERN)
     ========================================================================= */
  {
    id: 'pawtopia',
    slug: 'pawtopia',
    index: '06',
    title: 'Pawtopia',
    category: 'Full-Stack Development | MERN Stack',
    year: '2025',
    cardTheme: 'warm-personal',
    layoutVariant: 'warm-personal',
    specialLabel: 'MY FIRST MERN PROJECT',
    tagline:
      'Where technology meets the joy of finding a forever home.',
    oneLiner:
      'A pet adoption platform designed to connect animal shelters with potential adopters through a seamless digital experience.',
    personalReflection:
      'Pawtopia marks the beginning of my full-stack engineering journey. Built as my very first MERN-stack project during my 2025 BYTS internship, it taught me how frontend interfaces, REST APIs, JWT authentication, and MongoDB collections come together to serve a compassionate, real-world purpose.',
    overview:
      'Pawtopia is my first MERN-stack project — a pet adoption web application built to connect animal shelters with potential adopters. It simplifies pet discovery, pet listings, adoption requests, and centralized shelter pet management within a warm, accessible digital experience.',
    problemStatement:
      'Connecting animal shelters with prospective adopters often relies on scattered listings and manual inquiries, creating friction for families looking to adopt and making centralized pet management harder for shelter caretakers.',
    proposedSolution:
      'A full-stack MERN application combining React.js and Tailwind CSS on the frontend with Node.js, Express.js, REST APIs, JWT authentication, and MongoDB on the backend — giving adopters an inviting place to browse pets and submit adoption requests while supporting centralized pet management.',
    keyFeatures: [
      'Pet discovery allowing prospective adopters to explore companion animals smoothly',
      'Pet listings organized clearly for browsing available animals',
      'Adoption requests bridging prospective adopters directly with animal shelters',
      'Shelter-to-adopter connections streamlining communication and adoption workflows',
      'Centralized pet management backed by MongoDB and JWT-secured Express REST APIs',
    ],
    plannedModules: [],
    architectureKind: 'pawtopia-mern',
    architectureCaption:
      'MERN Full-Stack Architecture — connects the React & Tailwind frontend with Node.js/Express REST APIs, JWT Authentication, and MongoDB.',
    scopeNote: null,
    architectureSteps: [
      {
        stage: '01',
        title: 'React.js + Tailwind Client',
        detail: 'Responsive views for pet discovery, listings, About Pawtopia, adoption requests, and user authentication.',
      },
      {
        stage: '02',
        title: 'Node.js + Express REST API & JWT',
        detail: 'Handles user authentication via JWT, pet listing routes, adoption request endpoints, and centralized shelter operations.',
      },
      {
        stage: '03',
        title: 'MongoDB Document Store',
        detail: 'Stores pet listings, user accounts, and adoption request records in a structured NoSQL database.',
      },
    ],
    techStack: [
      'React.js',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Tailwind CSS',
      'Node.js',
      'Express.js',
      'MongoDB',
      'REST APIs',
      'JWT Authentication',
    ],
    contribution:
      'Built Pawtopia end-to-end as my first full-stack MERN project during my 2025 BYTS MERN-Stack Internship — crafting the React + Tailwind interface, implementing Node.js/Express REST APIs with JWT authentication, and structuring MongoDB collections for pet listings and adoption requests.',
    githubUrl: null,
    liveUrl: null,
    images: [
      {
        src: '/assets/projects/pawtopia/hero-home.jpg',
        alt: 'Pawtopia — The Companion Animal Trust Landing Page',
        caption: 'Pawtopia home screen — "Where every paw finds love and care."',
        featureContext: 'Home Interface & Navigation',
      },
      {
        src: '/assets/projects/pawtopia/about-pawtopia.jpg',
        alt: 'About Pawtopia — Companion Animal Care and Adoption Mission',
        caption: 'About Pawtopia screen detailing adoption, care, grooming, and street animal support.',
        featureContext: 'Mission & Adoption Context',
      },
    ],
    visualMotif: 'warm-pawtopia',
  },
];
