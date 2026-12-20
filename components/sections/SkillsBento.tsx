'use client';

import { motion } from 'framer-motion';
import { skillGroups } from '@/data/featuredProjects';

export default function SkillsBento() {
  return (
    <section id="skills" style={{ padding: '90px 24px' }}>
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
          03 / Toolkit
        </p>
        <h2
          className="font-clash font-semibold text-white mb-10"
          style={{
            fontSize: 'clamp(32px, 4.5vw, 52px)',
            lineHeight: 1.05,
            letterSpacing: '-1.5px'
          }}
        >
          The stack I reach for.
        </h2>

        {/* Bento grid — auto-fit so it reflows naturally */}
        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))' }}
        >
          {skillGroups.map(({ title, items }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.07,
                ease: [0.34, 1.56, 0.64, 1]
              }}
              whileHover={{ y: -6 }}
              className="rounded-[22px] flex flex-col gap-4"
              style={{
                background: '#06224a',
                border: '1px solid rgba(193,232,255,0.14)',
                boxShadow: '0 14px 36px rgba(0,0,0,0.32)',
                padding: '24px'
              }}
            >
              {/* Group header */}
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-label shrink-0" />
                <span className="font-mono font-bold text-[13px] text-pale tracking-[1px]">
                  {title}
                </span>
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {items.map((skill, chipIdx) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.84, y: 8 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    whileHover={{
                      scale: 1.09,
                      y: -2,
                      rotate: [-1.5, 1.5, 0],
                      backgroundColor: 'rgba(125,160,202,0.32)'
                    }}
                    whileTap={{ scale: 0.92, y: 1 }}
                    transition={{
                      type: 'spring',
                      stiffness: 460,
                      damping: 20,
                      delay: i * 0.04 + chipIdx * 0.025
                    }}
                    className="px-[14px] py-2 rounded-[20px] font-sans font-semibold text-[13px] text-chip-text cursor-default select-none"
                    style={{
                      backgroundColor: 'rgba(125,160,202,0.16)',
                      boxShadow: '0 3px 0 rgba(2,16,36,0.55)'
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
