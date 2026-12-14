'use client';

import { motion } from 'framer-motion';
export { calculateDuration } from '@/utils/calculateDuration';

interface Certification {
  name: string;
  issuer: string;
  date: string;
  url: string;
}

const CERTIFICATIONS: Certification[] = [
  {
    name: 'Google Analytics Certification',
    issuer: 'Google',
    date: 'Jul 2026',
    url: 'https://skillshop.credential.net/17b1eeb9-d6bd-4eb6-a14a-2bc24e02abfb#acc.E8Vku5Ym'
  },
  {
    name: 'AI Fluency: Framework & Foundations',
    issuer: 'Anthropic',
    date: 'Mar 2026',
    url: 'https://verify.skilljar.com/c/ytmvz2chmc44'
  },
  {
    name: 'LFS250: Kubernetes & Cloud Native',
    issuer: 'Linux Foundation',
    date: 'May 2025',
    url: 'https://www.credly.com/badges/6ee3f601-96dd-406e-bcbd-693bfd3bea06/linked_in_profile'
  },
  {
    name: 'React Learning Programme',
    issuer: 'Andela',
    date: 'Nov 2023',
    url: 'https://credsverse.com/credentials/c43a2b8c-9e72-4861-b82e-08b7ce99934c'
  },
  {
    name: 'Spring Security',
    issuer: 'Amigoscode',
    date: 'Aug 2022',
    url: 'https://app.amigoscode.com/courses/728126/certificate'
  },
  {
    name: 'Spring Fundamentals',
    issuer: 'Amigoscode',
    date: 'Jul 2022',
    url: 'https://app.amigoscode.com/courses/267273/certificate'
  },
  {
    name: 'Scientific Computing with Python',
    issuer: 'FreeCodeCamp',
    date: 'Sep 2022',
    url: 'https://freecodecamp.org/certification/Austine_Ndauwa/scientific-computing-with-python-v7'
  }
];

const DOT_COLORS = ['#C1E8FF', '#5483B3', '#7DD1A6'];

interface TimelineEntryProps {
  dotColor: string;
  date: string;
  title: string;
  subtitle?: string;
  bullets?: string[];
  children?: React.ReactNode;
}

function TimelineEntry({
  dotColor,
  date,
  title,
  subtitle,
  bullets,
  children
}: TimelineEntryProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative pl-9 pb-12 last:pb-0"
    >
      {/* Springy Dot */}
      <motion.div
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 460, damping: 18 }}
        className="absolute left-0 top-[5px] w-5 h-5 rounded-full -translate-x-[9px]"
        style={{
          background: dotColor,
          boxShadow: '0 0 0 5px #021024'
        }}
      />

      <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[3px] mb-2">
        {date}
      </p>
      <h3
        className="font-clash font-semibold text-[22px] text-white mb-3"
        style={{ lineHeight: 1.05 }}
      >
        {title}
      </h3>
      {subtitle && (
        <p className="font-sans text-[14px] text-muted mb-3">{subtitle}</p>
      )}
      {bullets && bullets.length > 0 && (
        <ul className="space-y-2.5">
          {bullets.map((b, i) => (
            <motion.li
              key={i}
              initial={{ opacity: 0, x: -8 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: i * 0.05,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              className="flex items-start gap-2.5 font-sans text-[15px] leading-[1.7] text-pale"
            >
              <span className="text-label mt-[2px] shrink-0">·</span>
              {b}
            </motion.li>
          ))}
        </ul>
      )}
      {children}
    </motion.div>
  );
}

export default function CurrentTimeLineExp() {
  return (
    <section id="experience" style={{ padding: '90px 24px' }}>
      <div className="max-w-[880px] mx-auto">
        {/* Header */}
        <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
          04 / Journey
        </p>
        <h2
          className="font-clash font-semibold text-white mb-12"
          style={{
            fontSize: 'clamp(32px, 4.5vw, 52px)',
            lineHeight: 1.05,
            letterSpacing: '-1.5px'
          }}
        >
          Where I&apos;ve been.
        </h2>

        {/* Timeline */}
        <div className="relative pl-[2px]">
          {/* Animated spine */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute left-0 top-1 bottom-2 w-[3px] origin-top rounded-full"
            style={{ background: '#1d4a82' }}
            aria-hidden="true"
          />

          <TimelineEntry
            dotColor={DOT_COLORS[0]}
            date="May 2023 — Present"
            title="Software Developer · eProd Solutions"
            bullets={[
              'Migrated eProd’s content site from WordPress to Next.js + Payload CMS (Lexical rich text, team pages, SMTP email) and built a React/Node.js QR batch traceability site serving 200+ farmers',
              'Implemented English/French i18n (React Intl) for francophone African markets, role-based auth workflows, and theme state management',
              'Backend REST API: license management, mobile device sync, Pesapal & SMS (Host Pinnacle / Africa’s Talking), plus porting legacy desktop payment & group-collection logic server-side',
              'Extended the Delphi / Object Pascal desktop platform (194-table MySQL DB): Stanbic Bank Kenya & I&M Bank payment providers, KRA eTIMS (saveItem, OSCU reverse invoicing), FastMM4 memory-leak fixes, MySQL 8.0 compatibility & Bluetooth thermal receipts',
              'Conducted live product demos at industry expos and wrote architecture & API documentation for team onboarding'
            ]}
          />

          <TimelineEntry
            dotColor={DOT_COLORS[1]}
            date="Nov 2020 — Dec 2024"
            title="B.Sc. Computer Science"
            subtitle="Dedan Kimathi University of Technology · Nyeri, Kenya"
          />

          <TimelineEntry
            dotColor={DOT_COLORS[2]}
            date="Certifications"
            title="Verified Credentials & Continuous Learning"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.a
                  key={cert.name}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 12, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 440,
                    damping: 22,
                    delay: idx * 0.045
                  }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  whileTap={{ y: 2, scale: 0.97 }}
                  className="group flex flex-col justify-between rounded-[18px] px-4 py-3.5"
                  style={{
                    background: '#06224a',
                    border: '1px solid rgba(193,232,255,0.16)',
                    boxShadow: '0 4px 0 #020e22',
                    textDecoration: 'none'
                  }}
                >
                  <span className="font-sans font-semibold text-[14px] text-white group-hover:text-pale transition-colors leading-snug">
                    {cert.name}
                  </span>
                  <span className="font-mono text-[11px] text-label mt-1.5 flex items-center justify-between">
                    <span>
                      {cert.issuer} · {cert.date}
                    </span>
                    <span className="text-pale opacity-75 group-hover:opacity-100">
                      Verify ↗
                    </span>
                  </span>
                </motion.a>
              ))}
            </div>
          </TimelineEntry>
        </div>
      </div>
    </section>
  );
}
