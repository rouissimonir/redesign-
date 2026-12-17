import type {
  BuildItem,
  CapabilityGroup,
  EducationItem,
  ExperienceItem,
  GitHubProject,
  SystemCaseStudy,
} from '../types/portfolio';

export const PORTFOLIO_ASSETS = {
  heroSculpture: '/src/assets/images/hero_architecture_sculpture_1797247196572.jpg',
  airportTower: '/src/assets/images/project_airport_tower_1797247201082.jpg',
  ledgerSystems: '/src/assets/images/project_ledger_systems_1797247201665.jpg',
  aiKnowledge: '/src/assets/images/project_ai_knowledge_1797247200203.jpg',
  gameLab: '/src/assets/images/build_game_lab_1797247203580.jpg',
  audioStudio: '/src/assets/images/build_audio_studio_1797247200802.jpg',
} as const;

export const PROFILE = {
  name: 'Monir Rouissi',
  role: 'Backend Software Engineer',
  availability: 'Open to remote roles',
  locationContext: 'Remote · Europe, US & Worldwide',
  headline: 'Reliable systems. Clear thinking.',
  lead: 'I design and deliver dependable enterprise software with Java, Spring Boot, relational databases, event-driven messaging, and AWS—paired with focused TypeScript interfaces and applied AI tools.',
  email: 'monirrouissi@outlook.com',
  githubHandle: 'rouissimonir',
  githubUrl: 'https://github.com/rouissimonir',
  legacyGithubUrl: 'https://github.com/mounirrouissi',
  linkedinUrl: 'https://www.linkedin.com/in/monirrouissi/',
  metrics: [
    { value: '5+', label: 'Years shipping', detail: 'Enterprise backend delivery since 2021' },
    { value: '04', label: 'Regulated domains', detail: 'Airport operations, banking, ticketing, and ERP' },
    { value: '23', label: 'Public repositories', detail: 'Distributed services, AI agents, and interactive builds' },
  ],
} as const;

export const SELECTED_SYSTEMS: SystemCaseStudy[] = [
  {
    id: 'airport-tower',
    index: '01',
    domain: 'Airport operations',
    title: 'Software for the airport tower',
    summary:
      'Spring Boot backend services and React operator workflows supporting live airport tower and air traffic operations for a Norway-based engineering team.',
    problem:
      'Air traffic and tower operators rely on real-time operational state where dropped messages, ambiguous status transitions, or slow UI updates create immediate friction.',
    architecture:
      'Event-driven Java & Spring Boot microservices coordinated over ActiveMQ Artemis queues with React operator views and AWS-managed delivery pipelines.',
    decisions: [
      'Isolated critical message consumers with idempotent handlers and explicit dead-letter recovery paths.',
      'Modeled operational transitions as strict domain state machines rather than loosely coupled flags.',
      'Built predictable REST contracts so frontend tower workflows stay resilient under intermittent links.',
    ],
    contribution:
      'Core backend feature delivery, ActiveMQ Artemis messaging flows, API contract design, and end-to-end React operator views.',
    stack: ['Java', 'Spring Boot', 'ActiveMQ Artemis', 'React', 'AWS'],
    year: '2025 — Present',
    image: PORTFOLIO_ASSETS.airportTower,
    imageAlt: 'Nordic airport air traffic control tower illuminated at twilight',
    featuredSpan: 'wide',
  },
  {
    id: 'ledgerpilot-system',
    index: '02',
    domain: 'Financial reconciliation',
    title: 'LedgerPilot double-entry reconciliation',
    summary:
      'AI reconciliation agent pairing a deterministic Spring Boot, Kafka, and PostgreSQL double-entry ledger core with a LangGraph agent featuring human approval and evals.',
    problem:
      'Autonomous finance agents fail in production when LLM decisions mutate accounting state without strict double-entry invariants or human sign-off boundaries.',
    architecture:
      'Immutable double-entry ledger engine in Java/Spring Boot streaming discrepancies via Kafka to a Python LangGraph workflow gated by deterministic guardrails.',
    decisions: [
      'Kept all posting mutations inside transactional Spring Boot services enforcing balanced debit/credit invariants.',
      'Added explicit human-in-the-loop approval checkpoints before resolving ambiguous reconciliation matches.',
      'Structured offline evaluation suites to measure match precision and guardrail compliance across edge cases.',
    ],
    contribution:
      'End-to-end architecture, ledger service implementation, Kafka event contracts, and LangGraph agent orchestration.',
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Python', 'LangGraph'],
    year: '2026',
    image: PORTFOLIO_ASSETS.ledgerSystems,
    imageAlt: 'Precision dark graphite blocks and warm brass balance plates symbolizing double-entry ledgers',
    repoUrl: 'https://github.com/rouissimonir/ledgerpilot',
    featuredSpan: 'standard',
  },
  {
    id: 'ai-knowledge-platform',
    index: '03',
    domain: 'AI knowledge management',
    title: 'AI-powered project & knowledge platform',
    summary:
      'Secure knowledge workspace combining document ingestion, PostgreSQL pgvector hybrid retrieval, source-cited answers, and role-scoped Spring Security access.',
    problem:
      'Teams needed fast semantic answers across internal project documentation without leaking restricted records or hallucinating unsupported claims.',
    architecture:
      'Java 21 and Spring Security backend indexing chunked documents into PostgreSQL with pgvector, pairing lexical and vector ranking with strict citation enforcement.',
    decisions: [
      'Enforced permission filtering inside the SQL retrieval layer before passages ever reach the language model.',
      'Combined full-text keyword scoring with vector similarity so exact identifiers and acronyms rank accurately.',
      'Required every generated response segment to reference verifiable document chunks and audit metadata.',
    ],
    contribution:
      'Full-stack architecture across Java 21, Spring Security, pgvector retrieval pipeline, and Angular client.',
    stack: ['Java 21', 'Spring Security', 'PostgreSQL', 'pgvector', 'Angular'],
    year: '2026',
    image: PORTFOLIO_ASSETS.aiKnowledge,
    imageAlt: 'Smoked-glass optical prisms refracting a focused beam of warm golden light',
    repoUrl: 'https://github.com/rouissimonir/smart-managment-system',
    featuredSpan: 'standard',
  },
  {
    id: 'cash-pooling',
    index: '04',
    domain: 'Banking & treasury',
    title: 'Cash pooling without blind spots',
    summary:
      'Treasury platform at Société Générale automating multi-subsidiary balance consolidation, reconciliation checks, and regulatory reporting.',
    problem:
      'Fragmented subsidiary balances created manual reconciliation delays and limited visibility into daily consolidated liquidity positions.',
    architecture:
      'Modular Java and Spring Boot treasury services backed by tuned relational SQL workflows and Angular operational reporting dashboards.',
    decisions: [
      'Structured deterministic batch and reconciliation checks with clear exception reporting for treasury analysts.',
      'Refactored heavy reporting queries and indexing strategies to sustain predictable end-of-day execution windows.',
      'Kept accounting calculations transparent and auditable from raw subsidiary movement to pooled summary.',
    ],
    contribution:
      'Backend service engineering, SQL optimization, reconciliation rule implementation, and Angular treasury modules.',
    stack: ['Java', 'Spring Boot', 'Angular', 'Relational SQL'],
    year: '2024 — 2025',
    featuredSpan: 'standard',
  },
  {
    id: 'booky-microservices',
    index: '05',
    domain: 'Distributed microservices',
    title: 'Booky & event-driven commerce services',
    summary:
      'Production-oriented Java & Spring Boot microservices suite demonstrating service decomposition, OAuth 2.0 security, resilience patterns, and observability.',
    problem:
      'Commerce order and inventory flows frequently break down under partial service outages or tightly coupled synchronous call chains.',
    architecture:
      'Independent order, product, and inventory Spring Boot services communicating synchronously over guarded APIs and asynchronously via Kafka topics.',
    decisions: [
      'Applied circuit breakers, timeouts, and retries to isolate downstream latency spikes.',
      'Secured inter-service and edge traffic with OAuth 2.0 and containerized integration testing.',
      'Wired structured metrics and distributed tracing to make cross-service request paths inspectable.',
    ],
    contribution:
      'System design, service implementation, Kafka notification flows, OAuth 2.0 setup, and Dockerized test suites.',
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'OAuth 2.0', 'Docker'],
    year: '2026',
    repoUrl: 'https://github.com/rouissimonir/Booky',
    featuredSpan: 'standard',
  },
  {
    id: 'panthera-erp',
    index: '06',
    domain: 'Enterprise ERP',
    title: 'Enterprise workflows with safer access',
    summary:
      'Java and Angular engineering for Sisthema / Panthera ERP, strengthening role-based authorization controls and eliminating SQL Server bottlenecks.',
    problem:
      'Long-lived ERP workflows accumulated permissive access checks and slow reporting tables that degraded day-to-day enterprise operations.',
    architecture:
      'Spring Boot domain services paired with fine-grained access policies, indexed SQL Server execution plans, and Angular enterprise modules.',
    decisions: [
      'Audited authorization boundaries across core workflows to enforce least-privilege access consistently.',
      'Profiled SQL Server query plans and restructured joins and indexes to cut high-frequency latency.',
      'Delivered incremental frontend improvements in Angular without disrupting active enterprise customers.',
    ],
    contribution:
      'Backend feature development, authorization hardening, SQL Server performance tuning, and Angular UI delivery.',
    stack: ['Java', 'Spring Boot', 'Angular', 'SQL Server'],
    year: '2022 — 2023',
    featuredSpan: 'standard',
  },
];

export const CURATED_GITHUB_PROJECTS: GitHubProject[] = [
  {
    id: 'rouissimonir/ledgerpilot',
    name: 'ledgerpilot',
    displayName: 'LedgerPilot',
    owner: 'rouissimonir',
    description:
      'AI reconciliation agent for double-entry ledgers: Spring Boot + Kafka + Postgres core paired with a Python LangGraph agent featuring human approval, guardrails, and evals.',
    category: 'ai-systems',
    language: 'Java',
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-12T10:27:14Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/ledgerpilot',
    featured: true,
    stack: ['Java', 'Spring Boot', 'Kafka', 'PostgreSQL', 'Python', 'LangGraph'],
    highlights: [
      'Deterministic double-entry ledger core enforcing balanced accounting invariants.',
      'Kafka event pipeline streaming reconciliation exceptions to an auditable agent workflow.',
      'Human-in-the-loop approval gates, deterministic guardrails, and evaluation harnesses.',
    ],
    image: PORTFOLIO_ASSETS.ledgerSystems,
    imageAlt: 'Dark graphite blocks and warm brass plates representing LedgerPilot double-entry reconciliation',
  },
  {
    id: 'rouissimonir/Booky',
    name: 'Booky',
    displayName: 'Booky Microservices',
    owner: 'rouissimonir',
    description:
      'Production-oriented BookStore application built with Java and Spring Boot microservices demonstrating resilience patterns, OAuth 2.0 security, integration testing, and observability.',
    category: 'java-spring',
    language: 'Java',
    stars: 1,
    forks: 0,
    updatedAt: '2026-09-15T08:29:38Z',
    defaultBranch: 'master',
    repoUrl: 'https://github.com/rouissimonir/Booky',
    featured: true,
    stack: ['Java', 'Spring Boot', 'OAuth 2.0', 'Docker', 'Observability', 'Integration Tests'],
    highlights: [
      'Decomposed domain services with both synchronous REST and asynchronous messaging.',
      'End-to-end resilience patterns, containerized delivery, and automated integration testing.',
      'Full-stack observability setup for tracing requests across service boundaries.',
    ],
  },
  {
    id: 'rouissimonir/smart-managment-system',
    name: 'smart-managment-system',
    displayName: 'Smart Management & Knowledge Platform',
    owner: 'rouissimonir',
    description:
      'AI-powered project management and knowledge platform featuring document ingestion, pgvector hybrid search, source-cited answers, and role-scoped Spring Security access.',
    category: 'ai-systems',
    language: 'Java',
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-07T14:23:32Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/smart-managment-system',
    featured: true,
    stack: ['Java 21', 'Spring Security', 'PostgreSQL', 'pgvector', 'Angular', 'RAG'],
    highlights: [
      'Hybrid lexical + vector retrieval inside PostgreSQL with pgvector.',
      'Access-controlled document ingestion ensuring answers respect workspace permissions.',
      'Explicit source citations attached to every retrieved knowledge answer.',
    ],
    image: PORTFOLIO_ASSETS.aiKnowledge,
    imageAlt: 'Smoked-glass prisms refracting golden light representing hybrid semantic search',
  },
  {
    id: 'rouissimonir/microservices',
    name: 'microservices',
    displayName: 'Order & Inventory Microservices',
    owner: 'rouissimonir',
    description:
      'Modern Spring Boot and Spring Cloud microservices architecture with independent order, product, and inventory services linked by Kafka event notifications.',
    category: 'java-spring',
    language: 'Java',
    stars: 1,
    forks: 0,
    updatedAt: '2026-09-14T07:44:44Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/microservices',
    featured: true,
    stack: ['Java', 'Spring Boot', 'Spring Cloud', 'Kafka', 'PostgreSQL'],
    highlights: [
      'Clean service boundaries between catalog, inventory reservation, and order lifecycle.',
      'Event-driven asynchronous notifications over Apache Kafka.',
      'Service discovery, centralized configuration, and gateway routing.',
    ],
  },
  {
    id: 'rouissimonir/my-programming-playground',
    name: 'my-programming-playground',
    displayName: 'Little Loop Coding Studio',
    owner: 'rouissimonir',
    description:
      'AI-assisted JVM and Python coding playground for translating, running, and comparing Kotlin, Java, and Python side by side in the browser without local setup.',
    category: 'typescript-web',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-09T09:41:23Z',
    defaultBranch: 'master',
    repoUrl: 'https://github.com/rouissimonir/my-programming-playground',
    featured: true,
    stack: ['TypeScript', 'React', 'Kotlin', 'Java', 'Python', 'Gemini API'],
    highlights: [
      'Side-by-side multi-language editor comparing JVM idioms with Python equivalents.',
      'Zero-setup browser workflow built for rapid experimentation and learning.',
      'AI-assisted code translation with clean diffing and execution feedback.',
    ],
  },
  {
    id: 'rouissimonir/Shopify-Integration-Platform',
    name: 'Shopify-Integration-Platform',
    displayName: 'Shopify Integration Platform',
    owner: 'rouissimonir',
    description:
      'Commerce integration platform designed to bridge Shopify storefronts with downstream inventory, webhook processing, and fulfillment workflows.',
    category: 'java-spring',
    language: 'Java',
    stars: 0,
    forks: 0,
    updatedAt: '2026-10-12T09:54:19Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/Shopify-Integration-Platform',
    featured: false,
    stack: ['Shopify API', 'Webhooks', 'REST APIs', 'Commerce Sync'],
    highlights: [
      'Structured webhook ingestion and catalog synchronization patterns.',
      'Decoupled connector boundaries for reliable commerce event handling.',
    ],
  },
  {
    id: 'rouissimonir/saudi-game',
    name: 'saudi-game',
    displayName: 'Saudi Game Prototype',
    owner: 'rouissimonir',
    description:
      'Interactive browser game built in TypeScript focusing on responsive canvas gameplay, state loops, and cultural world-building.',
    category: 'typescript-web',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-12-14T10:08:18Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/saudi-game',
    featured: false,
    stack: ['TypeScript', 'HTML5 Canvas', 'Game Loop'],
    highlights: [
      'Actively iterated interactive TypeScript game architecture.',
      'Self-contained simulation loop with modular game state management.',
    ],
  },
  {
    id: 'rouissimonir/idle-island-',
    name: 'idle-island-',
    displayName: 'Idle Island',
    owner: 'rouissimonir',
    description:
      'TypeScript incremental island builder exploring resource economies, progression curves, and tactile browser simulation mechanics.',
    category: 'typescript-web',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-10T22:12:06Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/idle-island-',
    featured: false,
    stack: ['TypeScript', 'Simulation', 'State Management'],
    highlights: [
      'Deterministic tick-based progression and resource generation math.',
      'Lightweight client architecture with persistent local progress.',
    ],
  },
  {
    id: 'rouissimonir/Sumo-Fruits',
    name: 'Sumo-Fruits',
    displayName: 'Sumo Fruits: The Bumper Bowl',
    owner: 'rouissimonir',
    description:
      'Arcade physics brawler set in a bumper bowl arena, built in TypeScript with knockback momentum and crisp collision physics.',
    category: 'typescript-web',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-23T16:35:37Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/Sumo-Fruits',
    featured: false,
    stack: ['TypeScript', '2D Physics', 'Canvas'],
    highlights: [
      'Elastic collision impulse physics and ring-out win conditions.',
      'Fast-paced browser arena prototype designed for immediate playability.',
    ],
  },
  {
    id: 'rouissimonir/jamjam',
    name: 'jamjam',
    displayName: 'JamJam Audio Lab',
    owner: 'rouissimonir',
    description:
      'Interactive browser audio jamming workspace built in JavaScript for real-time sound exploration and rhythm experimentation.',
    category: 'typescript-web',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-11-20T09:18:18Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/rouissimonir/jamjam',
    featured: false,
    stack: ['JavaScript', 'Web Audio', 'Interactive UI'],
    highlights: [
      'Low-latency browser audio synthesis and rhythmic looping.',
      'Minimalist interface built for spontaneous musical sketching.',
    ],
  },
  {
    id: 'rouissimonir/resumax',
    name: 'resumax',
    displayName: 'Resumax',
    owner: 'rouissimonir',
    description:
      'Focused resume layout and document builder designed for crisp typography, structured career histories, and clean print exports.',
    category: 'typescript-web',
    language: 'HTML',
    stars: 0,
    forks: 0,
    updatedAt: '2026-09-28T23:19:40Z',
    defaultBranch: 'master',
    repoUrl: 'https://github.com/rouissimonir/resumax',
    featured: false,
    stack: ['HTML', 'CSS', 'Print Layout'],
    highlights: [
      'Structured resume templates optimized for readability and ATS parsing.',
      'Zero-bloat browser workflow for fast CV iteration.',
    ],
  },
  {
    id: 'rouissimonir/last-reservation',
    name: 'last-reservation',
    displayName: 'Last Reservation',
    owner: 'rouissimonir',
    description:
      'Interactive TypeScript web experience exploring branching narrative scenes and atmospheric state transitions.',
    category: 'typescript-web',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2026-10-20T15:26:33Z',
    defaultBranch: 'claude/project-thread-0z1aq5',
    repoUrl: 'https://github.com/rouissimonir/last-reservation',
    featured: false,
    stack: ['TypeScript', 'Interactive Narrative', 'Web'],
    highlights: [
      'Choice-driven state progression with clean scene transitions.',
    ],
  },
  {
    id: 'mounirrouissi/image-paint',
    name: 'image-paint',
    displayName: 'Image Paint ML Studio',
    owner: 'mounirrouissi',
    description:
      'Full-stack Spring Boot and React machine learning application for image inpainting and super-resolution upscaling.',
    category: 'archive',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2024-06-15T10:00:00Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/mounirrouissi/image-paint',
    featured: false,
    stack: ['Spring Boot', 'React', 'TypeScript', 'ML APIs'],
    highlights: [
      'Earlier full-stack bridge between Java Spring backend orchestration and ML image models.',
      'Interactive mask drawing canvas and upscaling workflow.',
    ],
  },
  {
    id: 'mounirrouissi/dsl-diagrams-front',
    name: 'dsl-diagrams-front',
    displayName: 'AIVA DSL Diagram Generator',
    owner: 'mounirrouissi',
    description:
      'React frontend translating domain-specific language (DSL) specifications into visual architecture diagrams.',
    category: 'archive',
    language: 'JavaScript',
    stars: 0,
    forks: 0,
    updatedAt: '2024-03-10T10:00:00Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/mounirrouissi/dsl-diagrams-front',
    featured: false,
    stack: ['React', 'JavaScript', 'DSL Parsing', 'Diagramming'],
    highlights: [
      'Interactive parser-to-diagram visualization for structured domain specifications.',
    ],
  },
  {
    id: 'mounirrouissi/dash',
    name: 'dash',
    displayName: 'Spring Events Dashboard',
    owner: 'mounirrouissi',
    description:
      'TypeScript React analytics and operations dashboard paired with a Spring Boot backend events service.',
    category: 'archive',
    language: 'TypeScript',
    stars: 0,
    forks: 0,
    updatedAt: '2024-01-20T10:00:00Z',
    defaultBranch: 'main',
    repoUrl: 'https://github.com/mounirrouissi/dash',
    featured: false,
    stack: ['React', 'TypeScript', 'Spring Boot'],
    highlights: [
      'Full-stack event administration interface built around typed REST contracts.',
    ],
  },
];

export const BUILDS_CATALOG: BuildItem[] = [
  {
    id: 'build-qahwa-majlis-merge',
    slug: 'qahwa-majlis-merge',
    title: 'Qahwa & Majlis Merge',
    subtitle: 'Merge, brew & restore a Diriyah family Majlis across eight Saudi regions',
    category: 'games',
    status: 'On the App Store',
    date: 'Dec 2026',
    language: 'iOS · Arabic & English',
    stack: ['iOS', 'Merge Puzzle', 'Arabic RTL', 'English', 'Offline Play', 'No Ads'],
    summary:
      'Layla has come home to Diriyah, and her grandmother Noura’s family Majlis is falling apart. Merge coffee beans, dates, and sweets, host guests with steady-hand pours, restore historic wings, and carry the Majlis across eight iconic places in the Kingdom.',
    notes: [
      'Full Arabic (right-to-left) and English localization with one-tap smart merge, drag-and-tap controls, and reduced-motion support.',
      'Eight playable Saudi destinations: Historic Diriyah, Jeddah Al-Balad, AlUla Oasis, Taif Rose Gardens, Abha & Sarawat Mountains, Al-Ahsa Oasis, Riyadh Boulevard, and Al-Khobar Corniche.',
      'Plays offline after first launch with zero ads.',
    ],
    sections: [
      {
        heading: 'Merge & Host',
        bullets: [
          'Combine matching items on the board: coffee beans become cups, dates become treats, and simple sweets become a feast. Keep generators humming and fill guest orders before patience runs out.',
          'Every guest brings a taste and a story—serve the right cup in the right order, including steady-hand coffee pours, to hear more of their tale.',
        ],
      },
      {
        heading: 'Restore & Travel',
        bullets: [
          'Rebuild the Majlis wing by wing and choose how each corner looks, from carved wooden screens to rose sandstone.',
          'Carry the Majlis across eight places in the Kingdom: Historic Diriyah, Jeddah Al-Balad, AlUla Oasis, Taif Rose Gardens, Abha and the Sarawat Mountains, Al-Ahsa Oasis, Riyadh Boulevard, and Al-Khobar Corniche.',
        ],
      },
      {
        heading: 'A Story You Play',
        body: 'Short animated scenes with player choices, a rival who wants the land, and a grandmother’s secret. Selected lines are voiced, and every scene can be skipped.',
      },
      {
        heading: 'Made for Players',
        bullets: [
          'Fully in Arabic and English, with the entire game laid out right-to-left in Arabic.',
          'One-tap smart merge, drag-and-tap controls, and reduced-motion accessibility support.',
          'Plays completely offline after the first launch, with no ads.',
        ],
      },
    ],
    appStoreUrl: 'https://apps.apple.com/us/app/qahwa-majlis-merge/id6827965054',
    image: '/assets/aistudio/image_6562dd51.png',
    imageAlt: 'Qahwa & Majlis Merge app icon showing a gleaming golden Arabic coffee dallah steaming against a warm geometric star',
    imageFit: 'icon',
    spotlight: true,
  },
  {
    id: 'build-gatebreaker-math-siege',
    slug: 'gatebreaker-math-siege',
    title: 'Gatebreaker: Math Siege',
    subtitle: 'One-thumb 3D strategy siege where every math gate reshapes the battle',
    category: 'games',
    status: 'On the App Store',
    date: 'Dec 2026',
    language: 'iOS · 3D Strategy',
    stack: ['iOS', '3D Battles', 'Strategy', 'Puzzle', 'Offline Play', 'No Ads'],
    summary:
      'Every gate is a decision—pick the number that wins the war. Swipe with one thumb as your army marches toward boss castles, weighing +15, ×2, ÷2, relics, and commanders to outsmart the gates ahead.',
    notes: [
      'One-thumb portrait strategy runs designed for quick, high-stakes tactical planning.',
      'Real look-ahead decisions: the winning move is often one gate ahead, not the biggest number in front of you.',
      'Full 3D battles with hundreds of units, relics, commanders, and boss castles.',
    ],
    sections: [
      {
        heading: 'Core Gameplay',
        body: 'Gatebreaker is a one-thumb strategy game about math, timing, and nerve. As your army marches toward a castle, swipe to choose gates like +15, ×2, ÷2, or stranger modifiers—where the next gate, a relic, or a boss castle can flip the best choice.',
      },
      {
        heading: 'Highlights',
        bullets: [
          'One thumb, portrait mode, short tactical runs built for mobile play.',
          'Real look-ahead choices: the best answer is often one gate ahead rather than the biggest number right in front of you.',
          'Relics, commanders, and boss castles that change how every campaign run unfolds.',
          '3D battles featuring hundreds of marching units.',
        ],
      },
      {
        heading: 'Player-First Design',
        bullets: [
          'Works completely offline with zero ads, zero tracking, and no energy timers.',
          'Play Castle I free, with a single fair unlock for the full campaign.',
        ],
      },
    ],
    appStoreUrl: 'https://apps.apple.com/us/app/gatebreaker-math-siege/id6840941733',
    image: '/assets/aistudio/gatebreaker_icon.jpg',
    imageAlt: 'Gatebreaker: Math Siege app icon showing an armored miniature knight smashing through blue crystal math gates',
    imageFit: 'icon',
    spotlight: true,
  },
  {
    id: 'build-ledgerpilot',
    slug: 'ledgerpilot',
    title: 'LedgerPilot Agent',
    subtitle: 'Double-entry ledger reconciliation with deterministic guardrails',
    category: 'ai-tools',
    status: 'Active build',
    date: 'Dec 2026',
    language: 'Java + Python',
    stack: ['Spring Boot', 'Kafka', 'PostgreSQL', 'LangGraph', 'Evals'],
    summary:
      'Combines a strict Java/Spring Boot accounting core with a Python LangGraph agent that investigates ledger mismatches, proposes journal entries, and pauses for human sign-off.',
    notes: [
      'Separates probabilistic reasoning from deterministic ledger posting so balances can never drift.',
      'Streams exception events over Kafka with replayable audit trails.',
      'Includes an evaluation harness verifying approval gates and precision on edge-case splits.',
    ],
    repoUrl: 'https://github.com/rouissimonir/ledgerpilot',
    image: PORTFOLIO_ASSETS.ledgerSystems,
    imageAlt: 'Dark graphite and brass geometric balance plates representing LedgerPilot',
    spotlight: true,
  },
  {
    id: 'build-island-fortress',
    slug: 'idle-island',
    title: 'Idle Island & Fortress Lab',
    subtitle: 'Incremental coastal economy & modular game world prototypes',
    category: 'games',
    status: 'Playable prototype',
    date: 'Nov 2026',
    language: 'TypeScript',
    stack: ['TypeScript', 'Canvas', 'Economy Simulation', 'Asset Pipeline'],
    summary:
      'A pair of browser world-building prototypes—Idle Island and Walking Fortress—exploring tick-based resource economies, isometric tile staging, and crisp sprite pipelines.',
    notes: [
      'Pure simulation ticks decoupled from the rendering frame rate for deterministic balance.',
      'Paired with modular fortress asset experiments in walking-fortress-assets and fortress1.',
      'Built to run smoothly in the browser with zero external engine runtime overhead.',
    ],
    repoUrl: 'https://github.com/rouissimonir/idle-island-',
    image: PORTFOLIO_ASSETS.gameLab,
    imageAlt: 'Sculptural dark basalt coastal fortress island diorama with a warm brass lighthouse',
    spotlight: true,
  },
  {
    id: 'build-jamjam',
    slug: 'jamjam',
    title: 'JamJam Studio',
    subtitle: 'Browser-native rhythm & synthesizer jamming sketchbook',
    category: 'interactive',
    status: 'Active experiment',
    date: 'Nov 2026',
    language: 'JavaScript',
    stack: ['JavaScript', 'Web Audio API', 'Sequencer', 'Real-time UI'],
    summary:
      'A lightweight interactive jamming environment in the browser built for sketching rhythmic loops, tweaking sound parameters, and testing responsive audio timing.',
    notes: [
      'Explores drift-free Web Audio scheduling for tight percussion and synth loops.',
      'Tactile dark interface inspired by minimalist hardware synthesizers.',
    ],
    repoUrl: 'https://github.com/rouissimonir/jamjam',
    image: PORTFOLIO_ASSETS.audioStudio,
    imageAlt: 'Matte black minimalist desktop hardware synthesizer with knurled aluminum knobs and warm amber lights',
    spotlight: true,
  },
  {
    id: 'build-little-loop',
    slug: 'little-loop-studio',
    title: 'Little Loop Coding Studio',
    subtitle: 'Side-by-side Kotlin, Java & Python AI translation playground',
    category: 'ai-tools',
    status: 'Shipped tool',
    date: 'Sep 2026',
    language: 'TypeScript',
    stack: ['React', 'TypeScript', 'Kotlin', 'Java', 'Python', 'Gemini API'],
    summary:
      'A zero-setup browser workbench for translating, running, and comparing idiomatic Kotlin, Java, and Python snippets side by side.',
    notes: [
      'Designed for polyglot backend engineers moving between JVM ecosystems and Python AI tooling.',
      'Streamlines language comparisons without spinning up local toolchains.',
    ],
    repoUrl: 'https://github.com/rouissimonir/my-programming-playground',
    image: '/assets/experience/programming-playground.png',
    imageAlt: 'Little Loop Coding Studio showing Kotlin and Python editors side by side',
  },
  {
    id: 'build-saudi-game',
    slug: 'saudi-game',
    title: 'Saudi Game',
    subtitle: 'TypeScript canvas world & interactive gameplay loop',
    category: 'games',
    status: 'Recently updated',
    date: 'Dec 2026',
    language: 'TypeScript',
    stack: ['TypeScript', 'Canvas 2D', 'Game State Machine'],
    summary:
      'A freshly iterated TypeScript browser game exploring clean state transitions, responsive controls, and expressive regional visual design.',
    notes: [
      'Latest active game build pushed in December 2026.',
      'Structured around modular scene and input handlers for quick iteration.',
    ],
    repoUrl: 'https://github.com/rouissimonir/saudi-game',
  },
  {
    id: 'build-sumo-fruits',
    slug: 'sumo-fruits',
    title: 'Sumo Fruits: The Bumper Bowl',
    subtitle: '2D momentum physics arena brawler',
    category: 'games',
    status: 'Playable build',
    date: 'Sep 2026',
    language: 'TypeScript',
    stack: ['TypeScript', '2D Collision Physics', 'HTML5 Canvas'],
    summary:
      'Arcade arena prototype where elastic impulse collisions, ring-out boundaries, and snappy input response drive quick competitive rounds.',
    notes: [
      'Tuned collision restitution and friction curves for tactile knockback feel.',
      'Zero external physics engine—written directly in TypeScript for complete control.',
    ],
    repoUrl: 'https://github.com/rouissimonir/Sumo-Fruits',
  },
  {
    id: 'build-blade-crest',
    slug: 'blade-crest-combo-duelist',
    title: 'Blade Crest Combo Duelist',
    subtitle: 'Timing-driven melee combo combat prototype',
    category: 'games',
    status: 'Combat prototype',
    date: 'Nov 2026',
    language: 'TypeScript',
    stack: ['Combo State Machine', 'Frame Timing', 'Web'],
    summary:
      'Compact action combat experiment focused on chained strike windows, parry timing, and crisp visual hit feedback.',
    notes: [
      'Models attack startups, active windows, and cancel chains as explicit state tables.',
    ],
    repoUrl: 'https://github.com/rouissimonir/blade-crest-combo-duelist',
  },
  {
    id: 'build-last-reservation',
    slug: 'last-reservation',
    title: 'Last Reservation',
    subtitle: 'Atmospheric branching narrative experience',
    category: 'interactive',
    status: 'Interactive prototype',
    date: 'Oct 2026',
    language: 'TypeScript',
    stack: ['TypeScript', 'Narrative Graph', 'Responsive UI'],
    summary:
      'A quiet interactive fiction build centered on pacing, typography, and stateful choices that reshape how scenes unfold.',
    notes: [
      'Uses a clean declarative scene graph so narrative branches remain easy to audit and test.',
    ],
    repoUrl: 'https://github.com/rouissimonir/last-reservation',
  },
  {
    id: 'build-argon',
    slug: 'argon',
    title: 'Argon & Video Lab',
    subtitle: 'Lightweight systems & C# video processing experiments',
    category: 'ai-tools',
    status: 'Lab sandbox',
    date: 'Nov 2026',
    language: 'C# / Systems',
    stack: ['C#', 'Media Tooling', 'CLI Prototypes'],
    summary:
      'Focused technical sandboxes testing media pipeline automation, tooling ergonomics, and fast command-line utilities.',
    notes: [
      'Pairs the argon workbench with C# video automation experiments.',
    ],
    repoUrl: 'https://github.com/rouissimonir/argon',
  },
];

export const EXPERIENCE_PHOTOS = [
  {
    id: 'photo-acams',
    index: '01',
    organization: 'ACAMS Airport Tower Solutions',
    caption: 'Visiting the ACAMS office while building airport operations software with a Norway-based team.',
    src: '/assets/experience/acams_image.png',
    alt: 'Monir Rouissi visiting the ACAMS Airport Tower Solutions office',
    positionClass: 'object-top',
  },
  {
    id: 'photo-societe-generale',
    index: '02',
    organization: 'Société Générale',
    caption: 'With the engineering team behind the multi-subsidiary cash-pooling treasury platform.',
    src: '/assets/experience/societe_generale_image.jpg',
    alt: 'Monir Rouissi with the Société Générale engineering team',
    positionClass: 'object-center',
  },
] as const;

export const EXPERIENCE_TIMELINE: ExperienceItem[] = [
  {
    id: 'acams',
    period: 'Oct 2025 — Present',
    role: 'Software Engineer',
    organization: 'ACAMS Airport Tower Solutions',
    context: 'Remote · Norway-based team',
    summary:
      'Building mission-critical airport tower and air traffic operational software with Java, Spring Boot, ActiveMQ Artemis, AWS, and React.',
    highlights: [
      'Delivering reliable backend services and real-time messaging flows supporting live tower workflows.',
      'Collaborating daily in an international remote engineering team across Norway and Europe.',
      'Contributing end-to-end features spanning Spring Boot APIs, message brokers, and React operator views.',
    ],
    stack: ['Java', 'Spring Boot', 'ActiveMQ Artemis', 'React', 'AWS'],
  },
  {
    id: 'societe-generale',
    period: 'Dec 2024 — Oct 2025',
    role: 'Software Engineer',
    organization: 'Société Générale',
    context: 'Cash pooling · Banking',
    summary:
      'Engineered treasury services automating balance consolidation, subsidiary account reconciliation, and regulatory reporting.',
    highlights: [
      'Built and maintained Spring Boot treasury services under strict banking reliability and audit standards.',
      'Optimized relational SQL workflows for predictable multi-account reconciliation runs.',
      'Delivered Angular operational modules surfacing consolidated liquidity views clearly.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'SQL'],
  },
  {
    id: 'ticketing-startup',
    period: 'Sep 2023 — Dec 2024',
    role: 'Software Engineer',
    organization: 'Early-stage Ticketing Startup',
    context: 'Remote · Canada-based team',
    summary:
      'Owned backend APIs, event booking workflows, and cloud delivery in a fast-moving remote product team.',
    highlights: [
      'Designed resilient ticketing and reservation APIs handling bursty event demand safely.',
      'Partnered directly with founders and product engineers across time zones to ship customer-facing iterations.',
    ],
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'REST APIs', 'AWS'],
  },
  {
    id: 'sisthema-erp',
    period: 'Jan 2022 — Sep 2023',
    role: 'Software Engineer',
    organization: 'Sisthema / Panthera ERP',
    context: 'ERP · Security · SQL',
    summary:
      'Developed Java and Angular enterprise ERP capabilities with a focus on safer authorization models and SQL Server performance.',
    highlights: [
      'Strengthened role-based authorization boundaries across core enterprise modules.',
      'Profiled and tuned heavy SQL Server queries to noticeably improve operational response times.',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'SQL Server'],
  },
  {
    id: 'isi',
    period: 'Feb 2021 — Oct 2021',
    role: 'Software Developer · Part-time',
    organization: 'Institut Supérieur d’Informatique',
    context: 'Remote · Academic software',
    summary:
      'Built internal web software supporting academic workflows while completing a master’s degree in Software Engineering.',
    highlights: [
      'Delivered maintainable web applications and relational schemas for institutional operations.',
    ],
    stack: ['Java', 'SQL', 'Web Development'],
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: 'backend-jvm',
    title: 'Backend & JVM',
    items: ['Java 21', 'Kotlin', 'Spring Boot', 'Spring Cloud', 'Spring Security', 'JPA / Hibernate', 'REST APIs'],
  },
  {
    id: 'data-messaging',
    title: 'Data & Messaging',
    items: ['PostgreSQL', 'SQL Server', 'MySQL', 'Redis', 'SQL Tuning', 'ActiveMQ Artemis', 'Kafka', 'RabbitMQ', 'JMS'],
  },
  {
    id: 'delivery-quality',
    title: 'Cloud & Reliability',
    items: ['AWS', 'Docker', 'Jenkins', 'Cloudflare', 'JUnit', 'Mockito', 'Integration Testing'],
  },
  {
    id: 'frontend-ai',
    title: 'Interfaces & Applied AI',
    items: ['React', 'TypeScript', 'Angular', 'pgvector', 'RAG Systems', 'LangGraph', 'ONNX Runtime', 'OpenAI & Gemini APIs'],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    title: 'Master’s in Software Engineering',
    institution: 'University of Tunis El Manar',
    year: '2021',
  },
  {
    title: 'AWS Essential Training for Developers',
    institution: 'Amazon Web Services',
    year: '2024',
  },
  {
    title: 'Agile with Atlassian Jira',
    institution: 'Atlassian',
    year: '2024',
  },
];

export const WORK_PRINCIPLES = [
  {
    index: '01',
    title: 'Map the terrain',
    description:
      'Understand the domain rules, operational constraints, and the real people who depend on the system every day.',
  },
  {
    index: '02',
    title: 'Make it dependable',
    description:
      'Design service boundaries, failure paths, and observability before the happy path gets all the attention.',
  },
  {
    index: '03',
    title: 'Leave it clearer',
    description:
      'Ship software the next engineer can extend with confidence and the next operator can read without guesswork.',
  },
] as const;
