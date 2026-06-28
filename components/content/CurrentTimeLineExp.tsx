'use client';

import { motion } from 'framer-motion';
export { calculateDuration } from '@/utils/calculateDuration';

const CERTIFICATIONS = [
  'Andela React (2023)',
  'Spring Fundamentals & Security',
  'FreeCodeCamp',
  'Python',
  'LFS250 Kubernetes (2025)'
];

const DOT_COLORS = ['#C1E8FF', '#5483B3', '#7DA0CA'];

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
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative pl-9 pb-12 last:pb-0"
    >
      {/* Dot */}
      <div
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
        style={{ lineHeight: 1.0 }}
      >
        {title}
      </h3>
      {subtitle && (
        <p className="font-sans text-[14px] text-muted mb-3">{subtitle}</p>
      )}
      {bullets && bullets.length > 0 && (
        <ul className="space-y-2">
          {bullets.map((b, i) => (
            <li
              key={i}
              className="flex items-start gap-2 font-sans text-[15px] leading-[1.7] text-pale"
            >
              <span className="text-label mt-[2px] shrink-0">·</span>
              {b}
            </li>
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
          Where I've been.
        </h2>

        {/* Timeline */}
        <div
          className="relative"
          style={{ borderLeft: '3px solid #1d4a82', paddingLeft: '2px' }}
        >
          <TimelineEntry
            dotColor={DOT_COLORS[0]}
            date="May 2023 — Present"
            title="Full-stack Developer · eProd Solutions"
            bullets={[
              'Backend REST API: license management, mobile device sync & Pesapal payment processing',
              'WordPress → Next.js + Payload CMS migration for the corporate site',
              'KRA eTIMS compliance integration (OSCU device registration, invoice signing)',
              'MySQL optimization & indexing — ~30% report-time reduction on 194-table schema'
            ]}
          />

          <TimelineEntry
            dotColor={DOT_COLORS[1]}
            date="2020 — 2024"
            title="B.Sc. Computer Science"
            subtitle="Dedan Kimathi University of Technology"
          />

          <TimelineEntry
            dotColor={DOT_COLORS[2]}
            date="Certifications"
            title="Continuous Learning"
          >
            <div className="flex flex-wrap gap-2 mt-3">
              {CERTIFICATIONS.map((cert) => (
                <span
                  key={cert}
                  className="font-sans font-semibold text-[13px] text-chip-text rounded-[16px] px-4 py-3"
                  style={{
                    background: '#06224a',
                    border: '1px solid rgba(193,232,255,0.16)'
                  }}
                >
                  {cert}
                </span>
              ))}
            </div>
          </TimelineEntry>
        </div>
      </div>
    </section>
  );
}
