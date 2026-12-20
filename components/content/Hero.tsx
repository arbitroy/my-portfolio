'use client';

import { ArrowDownIcon, ArrowRightIcon } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.scrollY - 64;
  window.scrollTo({ top, behavior: 'smooth' });
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.34, 1.56, 0.64, 1] }
});

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ padding: '120px 24px 80px' }}
    >
      <div className="max-w-[1100px] mx-auto w-full">
        {/* Interactive status pill */}
        <motion.div
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 22 }}
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-5 cursor-default select-none"
          style={{
            background: 'rgba(6, 34, 74, 0.85)',
            border: '1px solid rgba(193, 232, 255, 0.18)',
            boxShadow: '0 4px 0 #020e22'
          }}
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-term-green opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-term-green" />
          </span>
          <span className="font-mono font-bold text-[11px] text-pale uppercase tracking-[2px]">
            Open to opportunities · 3+ yrs shipping
          </span>
        </motion.div>

        {/* Eyebrow */}
        <motion.p
          {...fadeUp(0.05)}
          className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-5"
        >
          Full-Stack Software Engineer · Nairobi, Kenya
        </motion.p>

        {/* H1 */}
        <h1
          className="font-clash font-bold text-white"
          style={{
            fontSize: 'clamp(54px, 11vw, 128px)',
            lineHeight: 0.92,
            letterSpacing: '-4px'
          }}
        >
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.34, 1.56, 0.64, 1] }}
          >
            Austine
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.2, ease: [0.34, 1.56, 0.64, 1] }}
          >
            Ndauwa
          </motion.span>
        </h1>

        {/* Lead paragraph */}
        <motion.p
          {...fadeUp(0.28)}
          className="text-pale font-sans leading-[1.6] mt-[26px] max-w-[580px]"
          style={{ fontSize: 'clamp(17px, 2vw, 21px)' }}
        >
          I build production web, mobile, and desktop apps that handle real
          money and real data — powering an AgriFinTech platform for{' '}
          <strong className="text-white font-bold">200+ farmers</strong> across
          African supply chains.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp(0.3)}
          className="flex flex-wrap gap-[14px] mt-[38px]"
        >
          <motion.button
            onClick={() => scrollToSection('work')}
            className="px-8 py-4 rounded-[34px] text-[15px] font-sans font-bold text-ink bg-pale flex items-center gap-1.5"
            style={{ boxShadow: '0 5px 0 #7DA0CA, 0 12px 28px rgba(0,0,0,0.35)' }}
            whileHover={{
              y: -2,
              scale: 1.04,
              boxShadow: '0 7px 0 #7DA0CA, 0 18px 34px rgba(0,0,0,0.42)'
            }}
            whileTap={{
              y: 4,
              scale: 0.96,
              boxShadow: '0 1px 0 #7DA0CA, 0 4px 10px rgba(0,0,0,0.25)'
            }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
          >
            See my work <ArrowRightIcon size={16} />
          </motion.button>

          <motion.button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 rounded-[34px] text-[15px] font-sans font-semibold text-pale"
            style={{
              border: '1.5px solid #5483B3',
              backgroundColor: 'rgba(6, 34, 74, 0.55)',
              boxShadow: '0 5px 0 #0a3a73'
            }}
            whileHover={{
              y: -2,
              scale: 1.04,
              backgroundColor: 'rgba(125,160,202,0.16)',
              boxShadow: '0 7px 0 #0a3a73'
            }}
            whileTap={{
              y: 4,
              scale: 0.96,
              boxShadow: '0 1px 0 #0a3a73'
            }}
            transition={{ type: 'spring', stiffness: 460, damping: 22 }}
          >
            Get in touch
          </motion.button>
        </motion.div>

        {/* Scroll hint */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className=" flex items-center gap-1.5 absolute bottom-8 left-1/2 -translate-x-1/2 font-mono font-bold text-[11px] text-label uppercase tracking-[2px] animate-bob select-none"
        >
          Scroll <ArrowDownIcon size={16}/>
        </motion.p>
      </div>
    </section>
  );
}
