export const profile = {
  name: 'Samuel Mugambi',
  title: 'Software Developer / IT Specialist',
  location: 'Based in Kenya',
  github: 'https://github.com/Sammy-117q',
  linkedin: 'https://www.linkedin.com/in/samuel-mugambi-6a040a282',
} as const;

export const machoMtaaUrl = 'https://macho-mtaa.vercel.app';
export const machoMtaaRepo = 'https://github.com/Sammy-117q/Macho-Mtaa';
export const datasetBuilderRepo = 'https://github.com/Sammy-117q/multi-ai-web-dataset-builder';
export const nexoraaRepo = 'https://github.com/Sammy-117q/Nexoraa';
export const hospitalityRepo = 'https://github.com/Sammy-117q/hospitality';

export const skillCategories = [
  {
    id: 'programming',
    number: '01',
    title: 'Programming and Software Development',
    summary:
      'The foundation: writing structured, maintainable code and applying engineering principles rather than just making things run.',
    skills: [
      {
        name: 'TypeScript and JavaScript',
        detail: 'Typed application logic, shared types between client and server, clean module boundaries.',
      },
      {
        name: 'Python',
        detail: 'Backend scripting, data pipelines and utility tooling, including test scripts for extraction workflows.',
      },
      {
        name: 'Application development',
        detail: 'Multi-role web applications with authentication, dashboards and role-based access.',
      },
      {
        name: 'Software engineering principles',
        detail: 'Object-oriented design, layered architecture, version-controlled SQL migrations and code review discipline.',
      },
    ],
  },
  {
    id: 'frontend',
    number: '02',
    title: 'Frontend Development',
    summary:
      'Interfaces that stay usable under real data, real roles and real screen sizes — not just polished demos.',
    skills: [
      {
        name: 'HTML and CSS',
        detail: 'Semantic markup, responsive layout systems and accessible component structure.',
      },
      {
        name: 'React',
        detail: 'Component architecture, context-based auth and routing guards, map and chart integrations.',
      },
      {
        name: 'Tailwind CSS',
        detail: 'Design-token-driven styling with consistent spacing, type scales and interaction states.',
      },
      {
        name: 'Vite',
        detail: 'Fast, standards-based builds and environment-based configuration for deploys.',
      },
    ],
  },
  {
    id: 'backend',
    number: '03',
    title: 'Backend Development',
    summary:
      'Where most of my work sits: the logic, rules and integrations that make an application trustworthy.',
    skills: [
      {
        name: 'Server-side programming',
        detail: 'Serverless functions (Deno/TypeScript) and Flask services handling classification, scoring and routing logic.',
      },
      {
        name: 'REST API development',
        detail: 'Designing endpoints with consistent contracts, validation and predictable error responses.',
      },
      {
        name: 'Authentication and authorization',
        detail: 'Session-based auth, OAuth 2.0 (Google), role-based access control and token-gated bootstrap flows.',
      },
      {
        name: 'Business logic in the database',
        detail: 'Triggers, helper functions and database-enforced validation so rules hold even outside the UI.',
      },
    ],
  },
  {
    id: 'databases',
    number: '04',
    title: 'Databases and Data Management',
    summary:
      'Modelling real domains carefully, because most production problems are data problems first.',
    skills: [
      {
        name: 'PostgreSQL and PostGIS',
        detail: 'Relational schema design with 20+ table domains, spatial columns and location-aware queries.',
      },
      {
        name: 'SQL and MongoDB',
        detail: 'Relational modelling for structured domains; document storage where the shape of the data fits it.',
      },
      {
        name: 'Data modelling',
        detail: 'Entity relationships, duplicate detection, canonical records and audit trails for multi-role systems.',
      },
      {
        name: 'Row Level Security',
        detail: 'Database-level access control with per-role policies — enforcement lives in the database, not the UI.',
      },
    ],
  },
  {
    id: 'tools',
    number: '05',
    title: 'Tools and Development Practice',
    summary:
      'The working habits that keep projects shippable: traceable changes, tested flows and clean deployments.',
    skills: [
      {
        name: 'Git and GitHub',
        detail: 'Branch-based workflows, meaningful history and documented repositories.',
      },
      {
        name: 'API integration',
        detail: 'Third-party and LLM API integrations with fallbacks, retries and provider-independent design.',
      },
      {
        name: 'Deployment',
        detail: 'Vercel frontends, Supabase infrastructure, environment-managed configuration.',
      },
      {
        name: 'Debugging and testing',
        detail: 'Pipeline-level test scripts, reproducible bug isolation and reading errors before guessing.',
      },
    ],
  },
] as const;

export interface Project {
  id: string;
  number: string;
  name: string;
  tagline: string;
  year: string;
  status: string;
  overview: string;
  problem: string;
  contribution: string[];
  decisions: { title: string; detail: string }[];
  functionality: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl: string;
  featured: boolean;
  preview: { label: string; lines: string[] }[];
}

export const projects = [
  {
    id: 'macho-mtaa',
    number: '01',
    name: 'Macho Mtaa',
    tagline: 'Civic reporting platform — from scattered complaints to structured, verified civic intelligence',
    year: '2025',
    status: 'Live, piloting in Kenya',
    overview:
      'A civic intelligence platform that connects citizens with the organisations responsible for fixing community problems — potholes, blocked drainage, flooding, garbage, broken streetlights and public safety incidents. It supports the complete incident lifecycle: reporting, classification, priority scoring, duplicate detection, organisation routing, field response, resolution and citizen feedback. Currently piloting in Kenya.',
    problem:
      'Neighbourhood complaints usually die in WhatsApp groups and word of mouth. Reports arrive scattered, unverified and unstructured — duplicated across channels, with no way to prioritise, no accountability trail, and no link between a citizen report and the organisation that can actually fix it. The result: repeated complaints, no visibility, and no measurable response.',
    contribution: [
      'Designed and built the full platform end to end: the React/TypeScript frontend, the PostgreSQL schema, security model and serverless backend.',
      'Designed a 22-table relational domain covering citizens, organisations, members, invitations, reports, incidents, assignments and audit events.',
      'Built the incident intelligence pipeline: AI-assisted classification, a weighted priority model and deterministic duplicate detection that links near-identical reports to a canonical incident.',
      'Implemented four distinct access roles (citizen, organisation member, platform admin, public visitor) with database-enforced routing, escalation and invitation flows.',
      'Integrated interactive mapping (Leaflet + OpenStreetMap) with PostGIS spatial columns so every incident is location-aware.',
      'Shipped the full incident lifecycle in the UI: report submission, verification, organisation routing, field assignment, resolution and citizen feedback.',
    ],
    decisions: [
      {
        title: 'A weighted, explainable priority score',
        detail:
          'Every incident gets a priority from a published formula — severity, urgency, impact, exposure and recurrence, each weighted and versioned in a platform settings table. Scores stay auditable and tunable instead of hidden inside an AI black box.',
      },
      {
        title: 'Deterministic first, AI-ready second',
        detail:
          'Report processing runs as a deterministic pipeline (classify, score, deduplicate, route) with a clean seam for an AI provider. The system works fully without one — intelligence is an enhancement, not a dependency.',
      },
      {
        title: 'Security enforced in the database',
        detail:
          'Row Level Security policies plus hardened trigger functions across all 22 tables. Reporter identity is never exposed on public endpoints, consistent with Kenya\u2019s Data Protection Act 2019 — a deliberate privacy position, not an afterthought.',
      },
      {
        title: 'Version-controlled schema',
        detail:
          'All schema lives in ordered SQL migrations (core schema, seed and helpers, RLS policies, security hardening) so the platform can be rebuilt from zero on any environment.',
      },
    ],
    functionality: [
      'Citizen reporting with geolocation and category selection',
      'AI-assisted incident classification with deterministic fallback',
      'Weighted priority scoring with tunable, versioned weights',
      'Duplicate detection and canonical incident linking',
      'Automatic routing of reports to the responsible organisation',
      'Field assignment, event tracking and resolution workflow',
      'One-time, permanently-locking admin bootstrap and secure token-gated invitations',
      'Public incident visibility with reporter PII protected',
    ],
    stack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Supabase (PostgreSQL + PostGIS)',
      'Edge Functions (Deno)',
      'Leaflet',
      'OpenStreetMap',
      'Recharts',
      'Vercel',
    ],
    liveUrl: machoMtaaUrl,
    repoUrl: machoMtaaRepo,
    featured: true,
    preview: [
      {
        label: 'Priority model',
        lines: [
          'P = 0.35S + 0.25U',
          '  + 0.20I + 0.10E',
          '  + 0.10R',
          '',
          '-- weights versioned in',
          '-- platform_settings',
        ],
      },
      {
        label: 'Report pipeline',
        lines: [
          'classify(report)',
          'scorePriority(class)',
          'findDuplicates(reports)',
          'linkCanonical(incident)',
          'routeToOrg(category)',
          'notify(assignees)',
        ],
      },
      {
        label: 'Access roles',
        lines: [
          'citizen        report',
          'organisation   respond',
          'admin          verify',
          'public         view',
          '',
          '-- RLS on all 22 tables',
        ],
      },
    ],
  },
  {
    id: 'dataset-builder',
    number: '02',
    name: 'Multi-AI Web Dataset Builder',
    tagline: 'Turning unstructured web pages into clean, exportable datasets with a multi-model LLM pipeline',
    year: '2025',
    status: 'Complete',
    overview:
      'A full-stack extraction platform: users provide target website URLs and a custom column schema, and the system scrapes the pages, cleans and synthesises structured records across a pool of specialised language models, then exports formatted CSV, Excel and JSON datasets with full metadata and audit trails.',
    problem:
      'Getting structured data out of web pages is tedious manual work — copy, paste, clean, repeat. Existing tools either produce brittle one-off scrapes or require heavy engineering per site. The gap: a general pipeline where a non-engineer defines the columns they want and gets a clean, typed dataset back.',
    contribution: [
      'Built the entire Flask application: routing, session handling and the extraction pipeline end to end.',
      'Implemented the scraping layer with BeautifulSoup4 and a cleaning stage that normalises messy page content before synthesis.',
      'Designed the multi-model architecture: a pool of four LLMs (GPT-OSS 120B, Llama 3.3 70B, GPT-OSS 20B, Llama 4 Scout) with a semantic NLP fallback so extraction continues when models are unavailable.',
      'Built Google OAuth 2.0 authentication with Authlib, including session management.',
      'Implemented dataset synthesis with automatic enrichment columns (domain category, sentiment, key entities) and export to CSV, XLSX and JSON.',
    ],
    decisions: [
      {
        title: 'A pool of models, not one provider',
        detail:
          'Extraction is distributed across four specialised LLMs with a semantic NLP fallback underneath. If a provider is down or rate-limited, the pipeline degrades gracefully instead of failing.',
      },
      {
        title: 'Schema-first extraction',
        detail:
          'The user defines the target columns up front; the pipeline synthesises records to fit that schema. Output is predictable and typed rather than whatever the scraper happens to find.',
      },
      {
        title: 'Auditability as a feature',
        detail:
          'Every export ships with metadata and audit information — provenance of each record, the models involved and the transformations applied — so datasets can be trusted, not just used.',
      },
    ],
    functionality: [
      'URL-based scraping with configurable column schemas',
      'Multi-model LLM synthesis with semantic NLP fallback',
      'Automatic enrichment: domain category, sentiment, key entities',
      'Export to CSV, Excel (.xlsx) and JSON',
      'Google OAuth 2.0 sign-in with session handling',
      'Dataset metadata and audit trails',
      'Pipeline-level test suite (test_pipeline.py)',
    ],
    stack: ['Python', 'Flask', 'BeautifulSoup4', 'Authlib', 'Google OAuth 2.0', 'Multi-model LLM APIs', 'NLP', 'SQLite'],
    repoUrl: datasetBuilderRepo,
    featured: true,
    preview: [
      {
        label: 'Model pool',
        lines: [
          'GPT-OSS 120B',
          'Llama 3.3 70B',
          'GPT-OSS  20B',
          'Llama 4 Scout',
          '--------------',
          'fallback: NLP',
        ],
      },
      {
        label: 'Pipeline',
        lines: [
          'fetch(url)',
          'scrape(pages)',
          'clean(records)',
          'synthesize(schema)',
          'enrich(fields)',
          'export(csv|xlsx|json)',
        ],
      },
      {
        label: 'Auth',
        lines: [
          'Continue with',
          'Google',
          '',
          '-- OAuth 2.0',
          '-- session-based',
        ],
      },
    ],
  },
  {
    id: 'nexoraa',
    number: '03',
    name: 'Nexoraa',
    tagline: 'Full-stack web application with a separated backend service',
    year: '2025',
    status: 'In development',
    overview:
      'A web application with a deliberate split between the React frontend and a dedicated backend service — structured as two codebases with a clear API boundary between them.',
    problem:
      'Practising the architecture that real products use: a frontend that does not talk to the database directly, and a backend that owns the logic and data access behind an API contract.',
    contribution: [
      'Structured the project as separate frontend (React + Vite) and backend codebases.',
      'Built the React client with a component-based interface and a defined API boundary.',
      'Developed the backend service that owns application logic and data access.',
    ],
    decisions: [
      {
        title: 'Frontend and backend as separate services',
        detail:
          'Instead of coupling the client to a database, all data flows through the backend API — the same architecture used in production systems, applied deliberately for practice.',
      },
    ],
    functionality: [
      'React client with component-based UI',
      'Dedicated backend service behind an API boundary',
    ],
    stack: ['React', 'Vite', 'JavaScript', 'Node.js backend'],
    repoUrl: nexoraaRepo,
    featured: false,
    preview: [
      {
        label: 'Architecture',
        lines: [
          'client/  React',
          '   |',
          '   v  API',
          'backend/ logic',
          '   |',
          '   v',
          'data layer',
        ],
      },
    ],
  },
  {
    id: 'hospitality',
    number: '04',
    name: 'Hospitality',
    tagline: 'React application for hospitality operations',
    year: '2025',
    status: 'In development',
    overview:
      'A React application built around hospitality workflows, exploring state management and interface design for an operational domain.',
    problem:
      'Hospitality teams need straightforward tools for day-to-day operations; this project applies component-driven React development to that problem space.',
    contribution: [
      'Built the React application structure and interface components.',
      'Applied a component library approach with reusable UI primitives.',
    ],
    decisions: [
      {
        title: 'Component-driven structure',
        detail:
          'The interface is composed from reusable primitives with a clear separation between screens, layout and shared UI.',
      },
    ],
    functionality: ['React component architecture', 'Reusable UI primitives and layout system'],
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repoUrl: hospitalityRepo,
    featured: false,
    preview: [
      {
        label: 'Structure',
        lines: [
          'components/',
          'layouts/',
          'pages/',
          '',
          '-- reusable',
          '-- primitives',
        ],
      },
    ],
  },
];

export const capabilities = [
  {
    number: '01',
    title: 'Backend application development',
    description:
      'Server-side services and serverless functions with real business logic: classification pipelines, scoring models, routing rules and background processing. Logic that holds when the UI is not looking.',
    points: ['Serverless functions (TypeScript/Deno)', 'Flask services in Python', 'Business rules enforced server-side'],
  },
  {
    number: '02',
    title: 'REST API development and integration',
    description:
      'Designing clean API contracts and integrating third-party services — authentication providers, LLM pools, mapping data — with fallbacks and predictable error handling.',
    points: ['Consistent endpoint contracts', 'Third-party API integration', 'Graceful degradation and fallbacks'],
  },
  {
    number: '03',
    title: 'Full-stack application development',
    description:
      'Complete applications from schema to interface: React frontends, backend services, databases and deployment — delivered as one working system, not disconnected parts.',
    points: ['React + TypeScript frontends', 'API-first architecture', 'End-to-end delivery'],
  },
  {
    number: '04',
    title: 'Database architecture and implementation',
    description:
      'Relational schema design for real domains: entity relationships, migrations under version control, access control at the database level and audit trails that survive scrutiny.',
    points: ['PostgreSQL schema design', 'Version-controlled migrations', 'Row Level Security policies'],
  },
  {
    number: '05',
    title: 'Software problem-solving',
    description:
      'Diagnosing why something does not work — duplicate records, failing integrations, broken auth flows — and fixing the cause rather than the symptom. Reading errors before guessing.',
    points: ['Root-cause debugging', 'Duplicate and data-integrity issues', 'Integration failure isolation'],
  },
  {
    number: '06',
    title: 'Technical implementation and system development',
    description:
      'Taking a requirement from idea to running system: scoping the data model, building the flows, handling the edge cases, and shipping something that works beyond the demo.',
    points: ['Requirement to schema to system', 'Multi-role platforms', 'Production-minded delivery'],
  },
] as const;

export const timeline = [
  {
    period: '2025 — present',
    title: 'Independent Software Development',
    kind: 'experience',
    org: 'Self-directed',
    location: 'Kenya',
    points: [
      'Designed and shipped Macho Mtaa, a civic reporting platform now live and piloting in Kenya — full-stack ownership from database schema to deployed frontend.',
      'Built the Multi-AI Web Dataset Builder, a Flask-based extraction platform with a multi-model LLM pipeline and OAuth 2.0 authentication.',
      'Developed supporting projects (Nexoraa, Hospitality) exploring separated frontend/backend architecture and component-driven React.',
    ],
  },
] as const;

export const education = [
  {
    period: 'In progress',
    title: 'Software Development and Information Technology',
    org: 'Self-directed study and applied projects',
    points: [
      'Focused on backend development, database design and full-stack application engineering.',
      'Skills developed through building and shipping real applications rather than coursework alone.',
    ],
  },
] as const;
