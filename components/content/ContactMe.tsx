'use client';

import { motion } from 'framer-motion';

export default function ContactMe() {
  return (
    <section id="contact" style={{ padding: '90px 24px 120px' }}>
      <div className="max-w-[1100px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.34, 1.56, 0.64, 1] }}
          className="relative text-center overflow-hidden rounded-[40px]"
          style={{
            background: 'linear-gradient(135deg,#0a3a73,#021024)',
            border: '1px solid rgba(193,232,255,0.16)',
            padding: '72px 40px'
          }}
        >
          {/* Morphing blobs */}
          <div
            className="absolute -top-24 -left-24 w-[200px] h-[200px] animate-blobMorph pointer-events-none"
            style={{ background: '#5483B3', opacity: 0.4 }}
            aria-hidden="true"
          />
          <div
            className="absolute -bottom-24 -right-24 w-[240px] h-[240px] animate-blobMorph-slow pointer-events-none"
            style={{ background: '#C1E8FF', opacity: 0.12 }}
            aria-hidden="true"
          />

          {/* Content */}
          <div className="relative z-10">
            <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-4">
              06 / Say Hello
            </p>
            <h2
              className="font-clash font-semibold text-white mb-5"
              style={{
                fontSize: 'clamp(34px, 5vw, 60px)',
                lineHeight: 1.02,
                letterSpacing: '-1.5px'
              }}
            >
              Let&apos;s build
              <br />
              something good.
            </h2>
            <p
              className="font-sans text-[17px] text-pale mx-auto mb-8"
              style={{ maxWidth: '440px' }}
            >
              Open to full-stack roles & freelance work. The fastest way to
              reach me:
            </p>

            <div className="flex flex-wrap justify-center gap-[14px]">
              <motion.a
                href="mailto:austinndauwa@gmail.com"
                className="px-6 py-4 rounded-[34px] font-sans font-bold text-[15px] text-ink bg-pale"
                style={{ boxShadow: '0 5px 0 #7DA0CA, 0 12px 28px rgba(0,0,0,0.35)' }}
                whileHover={{
                  y: -2,
                  scale: 1.04,
                  boxShadow: '0 7px 0 #7DA0CA, 0 16px 34px rgba(0,0,0,0.42)'
                }}
                whileTap={{
                  y: 4,
                  scale: 0.96,
                  boxShadow: '0 1px 0 #7DA0CA, 0 4px 10px rgba(0,0,0,0.25)'
                }}
                transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              >
                austinndauwa@gmail.com
              </motion.a>

              <motion.a
                href="tel:+254111643286"
                className="px-6 py-4 rounded-[34px] font-sans font-semibold text-[15px] text-pale"
                style={{
                  background: 'rgba(255,255,255,0.10)',
                  border: '1.5px solid rgba(193,232,255,0.30)',
                  boxShadow: '0 5px 0 rgba(2,16,36,0.75)'
                }}
                whileHover={{ y: -2, scale: 1.04, boxShadow: '0 7px 0 rgba(2,16,36,0.85)' }}
                whileTap={{ y: 4, scale: 0.96, boxShadow: '0 1px 0 rgba(2,16,36,0.75)' }}
                transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              >
                +254 111 643286
              </motion.a>

              <motion.a
                href="/resume.pdf"
                download
                className="px-6 py-4 rounded-[34px] font-sans font-semibold text-[15px] text-pale"
                style={{
                  background: 'rgba(255,255,255,0.10)',
                  border: '1.5px solid rgba(193,232,255,0.30)',
                  boxShadow: '0 5px 0 rgba(2,16,36,0.75)'
                }}
                whileHover={{ y: -2, scale: 1.04, boxShadow: '0 7px 0 rgba(2,16,36,0.85)' }}
                whileTap={{ y: 4, scale: 0.96, boxShadow: '0 1px 0 rgba(2,16,36,0.75)' }}
                transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              >
                Download Résumé
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Footer line */}
        <p className="text-center font-mono font-medium text-[13px] text-label mt-10">
          © 2026 Austine Ndauwa · designed & built from scratch
        </p>
      </div>
    </section>
  );
}
