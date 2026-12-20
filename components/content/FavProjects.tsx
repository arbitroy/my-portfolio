'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { featuredProjects, type FeaturedProject } from '@/data/featuredProjects';
import ProjectModal from '@/components/ui/ProjectModal';
import { ArrowDownRightIcon, ArrowUpRightIcon } from '@phosphor-icons/react';

const COUNT_WORDS = [
  'Zero',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten'
];

const projectCountWord =
  COUNT_WORDS[featuredProjects.length] ?? String(featuredProjects.length);

function ProjectCard({
  project,
  index,
  onClick
}: {
  project: FeaturedProject;
  index: number;
  onClick: () => void;
}) {
  const spanClass =
    project.span === 3
      ? 'sm:col-span-2 lg:col-span-3'
      : 'sm:col-span-1 lg:col-span-2';

  const chipBg =
    project.color.fg === '#021024'
      ? 'rgba(2,16,36,0.15)'
      : 'rgba(125,160,202,0.16)';
  const chipColor =
    project.color.fg === '#021024' ? '#021024' : '#dbeeff';

  return (
    <motion.button
      onClick={onClick}
      className={`col-span-full ${spanClass} relative flex flex-col text-left rounded-[22px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pale/50`}
      style={{
        background: project.color.bg,
        border: '1px solid rgba(193,232,255,0.14)',
        boxShadow: '0 14px 36px rgba(0,0,0,0.32)',
        padding: '24px',
        minHeight: project.feature ? '230px' : '200px',
        color: project.color.fg
      }}
      initial={{ y: 16, scale: 0.97, opacity: 0 }}
      whileInView={{ y: 0, scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        ease: [0.34, 1.56, 0.64, 1],
        delay: index * 0.07
      }}
      whileHover={{ y: -8, scale: 1.015, boxShadow: '0 24px 50px rgba(0,0,0,0.50)' }}
      whileTap={{ y: -2, scale: 0.98 }}
    >
      {/* Top row: swatch + badges */}
      <div className="flex items-start justify-between mb-auto">
        <motion.div
          whileHover={{ rotate: [-6, 6, 0], scale: 1.1 }}
          transition={{ type: 'spring', stiffness: 460, damping: 18 }}
          className="w-11 h-11 rounded-[13px] flex items-center justify-center font-clash font-semibold text-[20px] shrink-0"
          style={{
            background: project.color.accent,
            color:
              project.color.fg === '#021024' ? '#fff' : '#021024',
            boxShadow: '0 3px 0 rgba(2,16,36,0.45)'
          }}
        >
          {project.name[0]}
        </motion.div>

        <div className="flex items-center gap-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1 font-mono font-bold text-[11px] px-3 py-1 rounded-full"
              style={{
                background: 'rgba(255,255,255,0.12)',
                color: project.color.fg === '#021024' ? '#021024' : '#C1E8FF',
                border: '1px solid rgba(193,232,255,0.20)',
                textDecoration: 'none',
              }}
            >
              <span
                className="flex items-center gap-1.5 w-[6px] h-[6px] rounded-full shrink-0"
                style={{ background: '#27C93F' }}
              />
              Live <ArrowUpRightIcon size={16}/>
            </a>
          )}
          {project.winner && (
            <span
              className="font-mono font-bold text-[11px] px-3 py-1 rounded-full"
              style={{ background: '#E0B341', color: '#3a2a05' }}
            >
              ★ WINNER
            </span>
          )}
        </div>
      </div>

      {/* Bottom: title, tag, blurb, chips */}
      <div className="mt-auto pt-5 flex flex-col gap-2">
        <h3
          className="font-clash font-semibold text-[22px] leading-none"
          style={{ letterSpacing: '-0.5px', color: project.color.fg }}
        >
          {project.name}
        </h3>

        <p
          className="font-mono text-[12px]"
          style={{ color: project.color.accent }}
        >
          {project.tag}
        </p>

        {project.feature && project.short && (
          <p
            className="font-sans text-[14px] leading-[1.5] mt-1"
            style={{ color: project.color.fg, opacity: 0.85 }}
          >
            {project.short}
          </p>
        )}

        <div className="flex flex-wrap gap-[6px] mt-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-3 py-[6px] rounded-[16px] font-sans font-bold text-[11px]"
              style={{ background: chipBg, color: chipColor }}
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.button>
  );
}

export default function FavProjects() {
  const [selected, setSelected] = useState<FeaturedProject | null>(null);

  return (
    <section id="work" style={{ padding: '90px 24px' }}>
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div className="flex flex-wrap justify-between items-end gap-4 mb-10">
          <div>
            <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
              02 / Selected Work
            </p>
            <h2
              className="font-clash font-semibold text-white"
              style={{
                fontSize: 'clamp(32px, 4.5vw, 52px)',
                lineHeight: 1.05,
                letterSpacing: '-1.5px'
              }}
            >
              {projectCountWord} things I'm proud of.
            </h2>
          </div>
          <p className="flex items-center gap-1.5 font-sans text-[14px] text-label self-end pb-1">
            Tap any card to open <ArrowDownRightIcon size={16}/>
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {featuredProjects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onClick={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
