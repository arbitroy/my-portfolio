'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView } from 'framer-motion';
import Image from 'next/image';

const STAT_TILES = [
  { target: 3, suffix: '+', label: 'yrs exp', color: '#C1E8FF' },
  { target: 200, suffix: '+', label: 'farmers', color: '#C1E8FF' },
  { target: 194, suffix: '', label: 'tables', color: '#C1E8FF' },
  { target: 1, suffix: 'st', label: 'hack win', color: '#E0B341' }
];

function AnimatedStatValue({
  target,
  suffix,
  color
}: {
  target: number;
  suffix: string;
  color: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: target > 50 ? 1.1 : 0.7,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest))
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span
      ref={ref}
      className="font-clash font-semibold text-[22px] leading-none"
      style={{ color }}
    >
      {display}
      {suffix}
    </span>
  );
}

const cardVariant = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] as const }
});

export default function AboutMe() {
  return (
    <section id="about" style={{ padding: '90px 24px' }}>
      <div className="max-w-[1100px] mx-auto">
        {/* Section header */}
        <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
          01 / About
        </p>
        <h2
          className="font-clash font-semibold text-white mb-[34px] max-w-[760px]"
          style={{
            fontSize: 'clamp(32px, 4.5vw, 52px)',
            lineHeight: 1.05,
            letterSpacing: '-1.5px'
          }}
        >
          Three years shipping things people actually use.
        </h2>

        {/* Bento grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-4">
          {/* Bio card */}
          <motion.div
            {...cardVariant(0)}
            className="rounded-[24px] flex flex-col gap-5"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.14)',
              boxShadow: '0 14px 36px rgba(0,0,0,0.32)',
              padding: '30px'
            }}
          >
            {/* Header row */}
            <div className="flex items-center gap-4">
              <div className="w-[60px] h-[60px] rounded-[18px] overflow-hidden shrink-0">
                <Image
                  src="/austine.jpg"
                  alt="Austine Ndauwa"
                  width={60}
                  height={60}
                  className="w-full h-full object-cover"
                  priority
                />
              </div>
              <div>
                <p className="font-clash font-semibold text-[19px] text-white leading-tight">
                  Austine Ndauwa
                </p>
                <p className="font-mono text-[13px] text-label mt-1">
                  eProd Solutions · since 2023
                </p>
              </div>
            </div>

            {/* About paragraphs */}
            <p className="font-sans text-[16px] leading-[1.7] text-pale">
              I&apos;m a full-stack software developer at{' '}
              <strong className="text-white">eProd Solutions</strong>, an
              agri-tech cooperative platform serving farmers across multiple
              African countries. My work spans React, Next.js &amp; Payload CMS
              up front, REST APIs, Pesapal, Stanbic &amp; I&amp;M bank APIs, and
              KRA eTIMS compliance on the back, plus Kotlin apps on mobile.
            </p>
            <p className="font-sans text-[16px] leading-[1.7] text-muted">
              I also maintain and extend eProd&apos;s flagship Delphi / Object
              Pascal desktop platform on a 194-table MySQL production database —
              porting legacy payment workflows to REST, fixing FastMM4 memory
              leaks, and tuning production queries.
            </p>

            {/* Stat tiles */}
            <div className="grid grid-cols-4 gap-[10px]">
              {STAT_TILES.map(({ target, suffix, label, color }, idx) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 12, scale: 0.92 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    type: 'spring',
                    stiffness: 460,
                    damping: 20,
                    delay: idx * 0.06
                  }}
                  whileHover={{ y: -4, scale: 1.06, rotate: [-1, 1, 0] }}
                  whileTap={{ y: 2, scale: 0.94 }}
                  className="rounded-[14px] flex flex-col items-center gap-1 cursor-default select-none"
                  style={{
                    background: '#04173a',
                    border: '1px solid rgba(193,232,255,0.14)',
                    boxShadow: '0 4px 0 #020e22',
                    padding: '14px 8px'
                  }}
                >
                  <AnimatedStatValue
                    target={target}
                    suffix={suffix}
                    color={color}
                  />
                  <span className="font-sans font-medium text-[10px] text-label text-center leading-tight">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Terminal card */}
          <motion.div
            {...cardVariant(0.1)}
            className="rounded-[24px] overflow-hidden flex flex-col"
            style={{
              background: '#020e22',
              border: '1px solid rgba(193,232,255,0.16)',
              boxShadow: '0 14px 36px rgba(0,0,0,0.32)'
            }}
          >
            {/* Title bar */}
            <div
              className="flex items-center gap-[6px] px-[18px] py-[14px] shrink-0"
              style={{ background: '#06182f' }}
            >
              <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
              <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
              <span className="w-3 h-3 rounded-full bg-[#28c840]" />
              <span className="ml-3 font-mono text-[12px]" style={{ color: '#5e7ba3' }}>
                whoami.ts
              </span>
            </div>

            {/* Code body */}
            <pre
              className="p-6 font-mono text-[14px] leading-[1.95] flex-1 overflow-x-auto"
              style={{ margin: 0 }}
            >
              <span style={{ color: '#5e7ba3' }}>{'// full-stack, fintech-flavored'}</span>
              {'\n'}
              <span style={{ color: '#7DA0CA' }}>{'const '}</span>
              <span style={{ color: '#C1E8FF' }}>{'dev'}</span>
              <span className="text-white">{' = {'}</span>
              {'\n'}
              <span className="text-white">{'  name: '}</span>
              <span style={{ color: '#E0B341' }}>{"'Austine Ndauwa'"}</span>
              <span className="text-white">{',' }</span>
              {'\n'}
              <span className="text-white">{'  role: '}</span>
              <span style={{ color: '#E0B341' }}>{"'Full-stack Dev'"}</span>
              <span className="text-white">{',' }</span>
              {'\n'}
              <span className="text-white">{'  stack: ['}</span>
              <span style={{ color: '#7DD1A6' }}>{"'React'"}</span>
              <span className="text-white">{', '}</span>
              <span style={{ color: '#7DD1A6' }}>{"'Node'"}</span>
              <span className="text-white">{',' }</span>
              {'\n'}
              <span className="text-white">{'          '}</span>
              <span style={{ color: '#7DD1A6' }}>{"'Kotlin'"}</span>
              <span className="text-white">{', '}</span>
              <span style={{ color: '#7DD1A6' }}>{"'MySQL'"}</span>
              <span className="text-white">{', '}</span>
              <span style={{ color: '#7DD1A6' }}>{"'Delphi'"}</span>
              <span className="text-white">{'],' }</span>
              {'\n'}
              <span className="text-white">{'  based: '}</span>
              <span style={{ color: '#E0B341' }}>{"'Nairobi, KE'"}</span>
              <span className="text-white">{',' }</span>
              {'\n'}
              <span className="text-white">{'  open: '}</span>
              <span style={{ color: '#7DD1A6' }}>{'true'}</span>
              <span className="text-white">{',' }</span>
              {'\n'}
              <span className="text-white">{'}'}</span>
              {/* Blinking cursor */}
              <span
                className="inline-block align-text-bottom ml-[2px]"
                style={{
                  width: '9px',
                  height: '17px',
                  background: '#C1E8FF',
                  animation: 'blink 1s steps(1) infinite'
                }}
              />
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
