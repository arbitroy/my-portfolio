'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { FeaturedProject } from '@/data/featuredProjects';

interface Props {
  project: FeaturedProject | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  // Body scroll lock
  useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  // Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="modal-backdrop"
          className="fixed inset-0 z-[100] flex items-center justify-center p-6"
          style={{ background: 'rgba(2,8,20,0.7)', backdropFilter: 'blur(5px)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            key="modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={project.name}
            className="relative w-full max-w-[560px] max-h-[86vh] overflow-y-auto rounded-[30px]"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.18)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.60)'
            }}
            initial={{ y: 30, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.96, opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Banner */}
            <div
              className="h-[140px] flex items-center justify-center rounded-t-[30px] shrink-0"
              style={{ background: project.color.bg }}
            >
              <span
                className="font-clash font-semibold text-[56px] leading-none select-none"
                style={{ color: project.color.fg }}
              >
                {project.name[0]}
              </span>
            </div>

            {/* Close button */}
            <motion.button
              onClick={onClose}
              className="absolute top-4 right-4 w-[38px] h-[38px] rounded-full flex items-center justify-center text-white text-[16px]"
              style={{
                background: 'rgba(2,16,36,0.5)',
                border: '1px solid rgba(193,232,255,0.2)'
              }}
              whileHover={{ rotate: 90 }}
              transition={{ duration: 0.2 }}
              aria-label="Close modal"
            >
              ✕
            </motion.button>

            {/* Content */}
            <div style={{ padding: '30px 34px 36px' }}>
              <p className="font-mono font-medium text-[12px] text-label mb-2">
                {project.tag}
              </p>
              <h3
                className="font-clash font-semibold text-[30px] text-white mb-3"
                style={{ lineHeight: 1.05 }}
              >
                {project.name}
              </h3>
              <p className="font-sans text-[16px] leading-[1.6] text-pale mb-5">
                {project.blurb}
              </p>

              {project.points.length > 0 && (
                <ul className="space-y-2 mb-6">
                  {project.points.map((point, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 font-sans text-[15px] leading-[1.7] text-muted"
                    >
                      <span className="text-label mt-[2px] shrink-0">·</span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-[6px] rounded-[18px] font-sans font-bold text-[12px] text-chip-text"
                    style={{ background: 'rgba(125,160,202,0.18)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
