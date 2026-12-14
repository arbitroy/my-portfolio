'use client';

import { motion } from 'framer-motion';

/**
 * Custom ocean-wave geometric AN monogram + animated wordmark for the navbar.
 */
export default function BrandLogo() {
  return (
    <div className="flex items-center gap-2.5 shrink-0 select-none">
      {/* Monogram badge */}
      <motion.div
        whileHover={{ rotate: [-3, 3, 0], scale: 1.07 }}
        whileTap={{ y: 2, scale: 0.93 }}
        transition={{ type: 'spring', stiffness: 460, damping: 18 }}
        className="relative w-[36px] h-[36px] rounded-[12px] flex items-center justify-center overflow-hidden shrink-0"
        style={{
          background: 'linear-gradient(145deg, #0a3a73 0%, #04173a 100%)',
          border: '1px solid rgba(193, 232, 255, 0.28)',
          boxShadow: '0 3px 0 #020e22, inset 0 1px 0 rgba(193,232,255,0.22)'
        }}
      >
        {/* Subtle ocean wave at bottom of badge */}
        <motion.svg
          viewBox="0 0 36 36"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="logoWaveGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#C1E8FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#5483B3" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0 24 C8 20, 14 28, 22 23 C28 19, 32 24, 36 22 L36 36 L0 36 Z"
            fill="url(#logoWaveGrad)"
            animate={{
              d: [
                'M0 24 C8 20, 14 28, 22 23 C28 19, 32 24, 36 22 L36 36 L0 36 Z',
                'M0 22 C8 26, 15 19, 23 24 C29 27, 32 21, 36 24 L36 36 L0 36 Z',
                'M0 24 C8 20, 14 28, 22 23 C28 19, 32 24, 36 22 L36 36 L0 36 Z'
              ]
            }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Geometric stylized A + N monogram */}
          <path
            d="M8.5 24.5 L13.5 11.5 L18.5 24.5 M10.6 20 H16.4"
            fill="none"
            stroke="#C1E8FF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 24.5 V11.5 L27.5 24.5 V11.5"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </motion.svg>

        {/* Tiny mint spark dot */}
        <span
          className="absolute top-[4px] right-[4px] w-[5px] h-[5px] rounded-full"
          style={{
            background: '#7DD1A6',
            boxShadow: '0 0 6px rgba(125, 209, 166, 0.85)'
          }}
        />
      </motion.div>

      {/* Wordmark */}
      <div className="hidden sm:flex flex-col leading-none">
        <div className="flex items-baseline gap-[1px]">
          <span
            className="font-clash font-semibold text-[16px] text-white"
            style={{ letterSpacing: '-0.4px' }}
          >
            austine
          </span>
          <span className="font-clash font-bold text-[18px] text-pale">.</span>
        </div>
        <span className="font-mono text-[9px] uppercase tracking-[1.8px] text-label mt-[2px]">
          dev
        </span>
      </div>
    </div>
  );
}
