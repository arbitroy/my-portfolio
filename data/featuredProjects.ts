export interface ProjectColor {
  bg: string;
  fg: string;
  accent: string;
}

export interface FeaturedProject {
  id: string;
  name: string;
  tag: string;
  short?: string;
  blurb: string;
  points: string[];
  tech: string[];
  span: 2 | 3;
  feature: boolean;
  winner?: boolean;
  liveUrl?: string;
  repoUrl?: string;
  color: ProjectColor;
}

const PALE = '#C1E8FF';
const LABEL = '#7DA0CA';
const MID = '#5483B3';
const TERM_GREEN = '#7DD1A6';
const MUTED = '#9bbcdc';
const INK = '#021024';
const CARD = '#06224a';

export const featuredProjects: FeaturedProject[] = [
  {
    id: 'kenya-rain-engine',
    name: 'Kenya Rain Engine',
    tag: 'Climate · Simulator',
    short:
      'Interactive simulator of how Kenya’s forests, winds and the Biotic Pump pull ocean rain inland.',
    blurb:
      'An interactive climate-literacy simulator and advocacy tool that shows how Kenya’s highland forests act as a living atmospheric engine — condensing Indian Ocean monsoon winds into inland rainfall.',
    points: [
      'Water Tower canopy slider (5%–100%) shows real-time shifts in moisture pull, inland rainfall and river flow stability',
      'Monsoon regime switcher (Long Rains / Short Rains) and a 10,000 BP “Green Turkana” era mode',
      'Dryland agroforestry corridor toggle for Machakos, Kitui, Laikipia and Samburu',
      'D3-geo vegetation and biome map with an activist toolkit and shareable campaign snapshots'
    ],
    tech: ['Next.js', 'TypeScript', 'D3-geo', 'Three.js'],
    span: 3,
    feature: true,
    liveUrl: 'https://kenya-rain-engine.vercel.app/',
    repoUrl: 'https://github.com/arbitroy/kenya-rain-engine',
    color: { bg: 'linear-gradient(150deg,#1c6b52,#0c4035)', fg: '#fff', accent: TERM_GREEN }
  },
  {
    id: 'eprod-rest',
    name: 'eProd REST Server',
    tag: 'Backend · ongoing',
    short: 'The REST backend powering an AgriFinTech platform for 200+ daily users.',
    blurb:
      'The REST backend powering an AgriFinTech cooperative platform for 200+ daily users.',
    points: [
      'License management, mobile device sync & Pesapal payment processing',
      'SMS delivery via Host Pinnacle & Africa’s Talking',
      'Ported bank payments, group collection & collection-payment workflows from legacy Delphi desktop to REST',
      'MySQL query optimization & indexing on the 194-table production schema'
    ],
    tech: ['Node.js', 'REST', 'Pesapal', 'MySQL'],
    span: 3,
    feature: true,
    color: { bg: 'linear-gradient(150deg,#0a3a73,#052659)', fg: '#fff', accent: PALE }
  },
  {
    id: 'payload',
    name: 'Next.js + Payload',
    tag: 'Frontend · CMS',
    short: 'Migrated eProd’s content site off WordPress onto a self-owned stack.',
    blurb:
      'Migrated eProd’s content site off WordPress onto a self-owned Next.js + Payload stack.',
    points: [
      'Restructured the content model around Lexical rich text',
      'Rebuilt team management pages & Open Graph metadata',
      'Self-hosted SMTP email flow & role-based auth workflows',
      'English/French i18n (React Intl) for francophone African markets + GA4 tracking'
    ],
    tech: ['Next.js', 'Payload CMS', 'TypeScript', 'React Intl', 'GA4'],
    span: 3,
    feature: true,
    liveUrl: 'https://www.eprod-solutions.com/',
    color: { bg: CARD, fg: '#fff', accent: LABEL }
  },
  {
    id: 'eprod-desktop',
    name: 'eProd Desktop & Bank APIs',
    tag: 'Delphi · Fintech',
    short:
      'Flagship Delphi / Object Pascal cooperative platform on a 194-table MySQL production database.',
    blurb:
      'System of record for cooperative operations (farmer registration, produce collection, payments, consent, receipts) across multiple African countries.',
    points: [
      'Stanbic Bank Kenya & I&M Bank payment provider classes (OAuth token flow, balance enquiry, account & mobile-money B2C)',
      'Diagnosed FastMM4 memory leaks & double-free access violations via deep cloning and destructor ownership fixes',
      'Resolved MySQL 8.0 compatibility issues & fixed production MySQL backup batch scripts',
      'Bluetooth thermal-printer receipt formatting + consent-management & digital-signature workflow fixes'
    ],
    tech: ['Delphi', 'MySQL 8', 'Stanbic API', 'I&M API', 'FastMM4'],
    span: 2,
    feature: false,
    color: { bg: CARD, fg: '#fff', accent: PALE }
  },
  {
    id: 'etims',
    name: 'KRA eTIMS',
    tag: 'Compliance',
    blurb:
      'Reverse-invoicing integration so eProd meets Kenya’s e-invoicing requirements.',
    points: [
      'Built eTIMS API class for item registration (saveItem) wired into the produce registration form',
      'OSCU reverse invoicing (token-based consent flow, integrator authorization) & invoice signing',
      'Filtered KRA code tables to farm-relevant units + Postman integration collections'
    ],
    tech: ['OSCU', 'eTIMS', 'Delphi', 'Postman'],
    span: 2,
    feature: false,
    color: { bg: CARD, fg: '#fff', accent: MID }
  },
  {
    id: 'safewalk',
    name: 'SafeWalk',
    tag: 'Android · Wear OS',
    blurb:
      'A personal-safety app with a Wear OS companion that syncs phone ⇄ watch.',
    points: [
      'Kotlin / Jetpack Compose MVVM with Hilt DI and Room',
      'Bluetooth / Wi-Fi pairing + DataLayer sync between phone & wearable',
      'Emergency contacts & alerts',
      'Server backend; explored Kubernetes / AWS ECS deployment'
    ],
    tech: ['Kotlin', 'Compose', 'Wear OS', 'Hilt'],
    repoUrl: 'https://github.com/arbitroy/SafeWalk',
    span: 2,
    feature: false,
    color: { bg: CARD, fg: '#fff', accent: TERM_GREEN }
  },
  {
    id: 'clothes',
    name: 'Clothes Inventory',
    tag: 'Android · POS',
    blurb: 'Stock-management Android app for a second-hand clothing business.',
    points: [
      'Four-transaction model: Container Receipt, Stock In/Out, Carry Forward',
      'Glassmorphism / Apple HIG-inspired redesign + reports layer',
      'NestJS + PostgreSQL sync server',
      'Bluetooth ESC/POS receipt printing'
    ],
    tech: ['Kotlin', 'NestJS', 'PostgreSQL'],
    span: 2,
    feature: false,
    repoUrl: 'https://github.com/arbitroy/ClothesInventoryDesktop',
    color: { bg: CARD, fg: '#fff', accent: MUTED }
  },
  {
    id: 'trace',
    name: 'Batch Traceability',
    tag: 'Web · REST',
    short: 'A traceability site that decodes base64 QR codes and resolves batch data.',
    blurb:
      'A supply-chain traceability site that decodes base64 QR codes and resolves batch data.',
    points: [
      'QR → license ID → batch details (amounts, documents, farmer records, location)',
      'Serves 200+ farmers across the supply chain',
      'Resolved CORS issues through Docker containerization'
    ],
    tech: ['React', 'Node.js', 'Docker'],
    span: 3,
    feature: true,
    liveUrl: 'https://whoproducedthis.info/',
    repoUrl: 'https://github.com/arbitroy/Batch-trace',
    color: { bg: 'linear-gradient(150deg,#5483B3,#3a6494)', fg: INK, accent: INK }
  },
  {
    id: 'healthcloud',
    name: 'HealthCloud',
    tag: 'Hackathon · 1st place',
    short: 'Winner of the Savannah Informatics HealthCloud Hackathon (June 2023).',
    blurb:
      'Winner of the Savannah Informatics HealthCloud Hackathon (June 2023).',
    points: [
      'Healthcare solution built around the available APIs',
      'Took first place among competing teams'
    ],
    tech: ['APIs', 'Healthcare'],
    span: 3,
    feature: true,
    winner: true,
    color: {
      bg: 'linear-gradient(150deg,#E0B341,#c79320)',
      fg: '#3a2a05',
      accent: '#3a2a05'
    }
  }
];

export const skillGroups = [
  {
    title: 'FRONTEND & UI',
    items: [
      'React',
      'Next.js',
      'TypeScript',
      'JavaScript (ES6+)',
      'Tailwind CSS',
      'Payload CMS',
      'Mapbox GL',
      'i18n (React Intl)',
      'Accessibility'
    ]
  },
  {
    title: 'BACKEND & APIS',
    items: [
      'REST APIs',
      'Node.js',
      'Spring Boot (Java)',
      'Pesapal SDK',
      'Bank APIs (I&M, Stanbic)',
      'KRA eTIMS',
      'SMS (Host Pinnacle, Africa’s Talking)'
    ]
  },
  {
    title: 'LEGACY & DESKTOP',
    items: [
      'Delphi / Object Pascal',
      'Desktop-to-REST Migration',
      'FastMM4 Debugging',
      'MySQL 8 Compatibility',
      'Bluetooth Thermal Printing'
    ]
  },
  {
    title: 'DATABASE',
    items: [
      'MySQL Optimization',
      'Schema Migration',
      'PostgreSQL / PostGIS',
      'NestJS + Prisma',
      'MongoDB',
      'Redis',
      'SQLite'
    ]
  },
  {
    title: 'MOBILE',
    items: [
      'Android / Kotlin',
      'Jetpack Compose',
      'Offline-First',
      'Wear OS',
      'Firebase'
    ]
  },
  {
    title: 'TOOLING',
    items: [
      'Git & GitHub',
      'Docker',
      'Postman',
      'Linux',
      'Agile / Scrum'
    ]
  }
];
