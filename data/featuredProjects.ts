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
    id: 'eprod-rest',
    name: 'eProd REST Server',
    tag: 'Backend · ongoing',
    short: 'The REST backend powering an AgriFinTech platform for 200+ daily users.',
    blurb:
      'The REST backend powering an AgriFinTech cooperative platform for 200+ daily users.',
    points: [
      'License management, mobile device sync & Pesapal payment processing',
      'SMS delivery via Host Pinnacle',
      'Migrating legacy Delphi desktop payment logic server-side (ProcessCollection / TUriArray patterns)',
      'MySQL optimization & indexing on the 194-table production schema'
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
      'Team collection + Open Graph metadata',
      'CTA email flow via self-hosted SMTP / Mailhog',
      'Lead-management dashboard with GA4 tracking'
    ],
    tech: ['Next.js', 'Payload CMS', 'TypeScript', 'GA4'],
    span: 3,
    feature: true,
    liveUrl: 'https://www.eprod-solutions.com/',
    color: { bg: CARD, fg: '#fff', accent: LABEL }
  },
  {
    id: 'etims',
    name: 'KRA eTIMS',
    tag: 'Compliance',
    blurb:
      'Reverse-invoicing integration so eProd meets Kenya’s e-invoicing requirements.',
    points: [
      'OSCU device registration, invoice signing & sandbox submission',
      'Postman collections for the integration flows',
      'Resolved integrator authorization issues'
    ],
    tech: ['OSCU', 'eTIMS', 'Postman'],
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
    title: 'FRONTEND',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Tailwind', 'Payload CMS']
  },
  {
    title: 'BACKEND & API',
    items: ['REST APIs', 'Node.js', 'Spring Boot', 'Pesapal', 'KRA eTIMS', 'SMS APIs']
  },
  {
    title: 'DATABASE',
    items: ['MySQL', 'PostgreSQL', 'NestJS + Prisma', 'Schema migration', 'MongoDB', 'Redis', 'Firebase Realtime Database', 'SQLite']
  },
  {
    title: 'MOBILE',
    items: ['Kotlin', 'Jetpack Compose', 'Wear OS', 'Firebase']
  },
  {
    title: 'TOOLING',
    items: ['Git', 'GitHub', 'Docker', 'Postman', 'Linux', 'Jira',  'Agile / Scrum']
  }
];
