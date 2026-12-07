'use client';

import { useEffect, useRef } from 'react';

// Each layer: idle breathing amplitude (fraction of scaleY), oscillation frequency
// (rad/s), phase offset, and how far it extends on scroll (multiplier on pressure 0→1).
// Front layers extend dramatically; back layers barely move.
const LAYERS = [
  { fill: '#06203f', d: 'M0,100 C160,30 300,250 380,380 C470,520 700,470 880,540 C1080,620 1260,600 1440,560 L1440,900 L0,900 Z', idleAmp: 0.06, freq: 0.28, phase: 0.0, extendFactor: 0.12 },
  { fill: '#0a3a73', d: 'M0,300 C140,210 290,420 370,540 C470,690 690,600 860,690 C1040,780 1200,760 1320,900 L0,900 Z',         idleAmp: 0.09, freq: 0.33, phase: 1.2, extendFactor: 0.30 },
  { fill: '#14507f', d: 'M0,500 C120,400 260,610 340,710 C440,840 620,720 770,800 C900,870 980,860 1010,900 L0,900 Z',           idleAmp: 0.12, freq: 0.38, phase: 2.5, extendFactor: 0.55 },
  { fill: '#246a9c', d: 'M0,670 C110,580 230,760 310,830 C410,915 540,820 640,868 C700,896 712,894 735,900 L0,900 Z',           idleAmp: 0.15, freq: 0.44, phase: 0.8, extendFactor: 0.90 },
  { fill: '#3f86bf', d: 'M0,790 C90,720 195,830 265,866 C350,908 420,876 470,900 L0,900 Z',                                     idleAmp: 0.20, freq: 0.52, phase: 3.1, extendFactor: 1.50 },
  { fill: '#62a0d0', d: 'M0,855 C65,815 135,876 195,894 L240,900 L0,900 Z',                                                     idleAmp: 0.26, freq: 0.62, phase: 1.7, extendFactor: 2.40 },
];

export default function LayeredBackdrop() {
  const groupRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    // target: spikes instantly on scroll, decays fast
    // pressure: lerps toward target — gives smooth ease-in and ease-out
    let target = 0;
    let pressure = 0;
    let lastScrollY = window.scrollY;
    let rafId: number;
    const startTime = performance.now();

    const onScroll = () => {
      const sy = window.scrollY;
      target = Math.min(target + Math.abs(sy - lastScrollY) * 0.05, 1);
      lastScrollY = sy;
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const tick = (now: number) => {
      if (!document.hidden) {
        const t = (now - startTime) / 1000;

        // target decays quickly; pressure chases it slowly (lerp = interpolation)
        target *= 0.88;
        pressure += (target - pressure) * 0.07;

        groupRefs.current.forEach((el, i) => {
          if (!el) return;
          const { idleAmp, freq, phase, extendFactor } = LAYERS[i];
          // idle: oscillates from 1.0 to 1+idleAmp (never shrinks below rest)
          const idle = idleAmp * (0.5 + 0.5 * Math.sin(t * freq + phase));
          const scaleY = 1 + idle + pressure * extendFactor;
          el.style.transform = `scaleY(${scaleY.toFixed(4)})`;
        });
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        pointerEvents: 'none',
        overflow: 'hidden'
      }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMinYMax slice"
        style={{ display: 'block' }}
      >
        <rect width="1440" height="900" fill="#021024" />
        {LAYERS.map((layer, i) => (
          <g
            key={i}
            ref={el => { groupRefs.current[i] = el; }}
            style={{ transformOrigin: '0px 900px', willChange: 'transform' }}
          >
            <path fill={layer.fill} d={layer.d} />
          </g>
        ))}
      </svg>
    </div>
  );
}
