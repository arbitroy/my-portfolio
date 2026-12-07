'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SparkleIcon, FireIcon, LightningIcon } from '@phosphor-icons/react';

export const DUO_SPRING = {
  type: 'spring' as const,
  stiffness: 460,
  damping: 22,
  mass: 0.9
};

export const DUO_EASE = [0.34, 1.56, 0.64, 1] as const;

type DuoVariant = 'pale' | 'ocean' | 'ghost' | 'gold';

const VARIANT_STYLES: Record<
  DuoVariant,
  { bg: string; color: string; lip: string; border?: string }
> = {
  pale: {
    bg: '#C1E8FF',
    color: '#021024',
    lip: '#7DA0CA'
  },
  ocean: {
    bg: '#5483B3',
    color: '#ffffff',
    lip: '#0a3a73'
  },
  ghost: {
    bg: 'rgba(6, 34, 74, 0.9)',
    color: '#C1E8FF',
    lip: '#020e22',
    border: '1.5px solid rgba(193, 232, 255, 0.25)'
  },
  gold: {
    bg: '#E0B341',
    color: '#021024',
    lip: '#9c781d'
  }
};

interface DuoButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: DuoVariant;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  ariaLabel?: string;
}

/**
 * Tactile Duolingo-style 3D pressable button with springy hover lift and physical tap squish.
 */
export function DuoButton({
  children,
  onClick,
  variant = 'pale',
  className = '',
  type = 'button',
  ariaLabel
}: DuoButtonProps) {
  const s = VARIANT_STYLES[variant];
  return (
    <motion.button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={`inline-flex items-center justify-center gap-2 rounded-[22px] font-sans font-bold select-none ${className}`}
      style={{
        background: s.bg,
        color: s.color,
        border: s.border ?? 'none',
        boxShadow: `0 5px 0 ${s.lip}, 0 12px 24px rgba(0,0,0,0.28)`
      }}
      whileHover={{
        y: -2,
        scale: 1.025,
        boxShadow: `0 7px 0 ${s.lip}, 0 16px 30px rgba(0,0,0,0.36)`
      }}
      whileTap={{
        y: 4,
        scale: 0.97,
        boxShadow: `0 1px 0 ${s.lip}, 0 4px 10px rgba(0,0,0,0.25)`
      }}
      transition={DUO_SPRING}
    >
      {children}
    </motion.button>
  );
}

interface DuoAnchorProps {
  children: React.ReactNode;
  href: string;
  variant?: DuoVariant;
  className?: string;
  download?: boolean;
  target?: string;
  rel?: string;
}

/**
 * Tactile Duolingo-style 3D pressable anchor link.
 */
export function DuoAnchor({
  children,
  href,
  variant = 'pale',
  className = '',
  download,
  target,
  rel
}: DuoAnchorProps) {
  const s = VARIANT_STYLES[variant];
  return (
    <motion.a
      href={href}
      download={download}
      target={target}
      rel={rel}
      className={`inline-flex items-center justify-center gap-2 rounded-[22px] font-sans font-bold select-none ${className}`}
      style={{
        background: s.bg,
        color: s.color,
        border: s.border ?? 'none',
        boxShadow: `0 5px 0 ${s.lip}, 0 12px 24px rgba(0,0,0,0.28)`
      }}
      whileHover={{
        y: -2,
        scale: 1.025,
        boxShadow: `0 7px 0 ${s.lip}, 0 16px 30px rgba(0,0,0,0.36)`
      }}
      whileTap={{
        y: 4,
        scale: 0.97,
        boxShadow: `0 1px 0 ${s.lip}, 0 4px 10px rgba(0,0,0,0.25)`
      }}
      transition={DUO_SPRING}
    >
      {children}
    </motion.a>
  );
}

/**
 * Playful 3-bar rant spice meter with staggered spring entrance.
 */
export function DuoSpiceMeter({ level }: { level: 1 | 2 | 3 }) {
  const labels = ['Mild', 'Spicy', 'Unfiltered'];
  return (
    <div
      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-label"
      title={`Rant spice: ${labels[level - 1]}`}
    >
      <div className="flex items-end gap-[3px] h-3">
        {[1, 2, 3].map((bar) => {
          const active = bar <= level;
          return (
            <motion.span
              key={bar}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ delay: bar * 0.08, ...DUO_SPRING }}
              className="w-[4px] rounded-full origin-bottom"
              style={{
                height: `${5 + bar * 2.5}px`,
                background: active
                  ? level === 3
                    ? '#E0B341'
                    : '#7DD1A6'
                  : 'rgba(193,232,255,0.18)'
              }}
            />
          );
        })}
      </div>
      <span>{labels[level - 1]}</span>
    </div>
  );
}

const REACTIONS = [
  { id: 'real', label: 'So real', icon: SparkleIcon, color: '#7DD1A6' },
  { id: 'hot', label: 'Hot take', icon: FireIcon, color: '#E0B341' },
  { id: 'brain', label: 'Felt that', icon: LightningIcon, color: '#C1E8FF' }
] as const;

type ReactionId = (typeof REACTIONS)[number]['id'];

interface Particle {
  id: number;
  label: string;
  color: string;
}

/**
 * Gamified Duolingo-style reaction pills with floating +1 pops and localStorage persistence.
 */
export function DuoReactionBar({ slug }: { slug: string }) {
  const [counts, setCounts] = useState<Record<ReactionId, number>>({
    real: 12,
    hot: 8,
    brain: 15
  });
  const [picked, setPicked] = useState<Record<ReactionId, boolean>>({
    real: false,
    hot: false,
    brain: false
  });
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(`rant-reactions:${slug}`);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.counts) setCounts(parsed.counts);
        if (parsed.picked) setPicked(parsed.picked);
      }
    } catch {
      // ignore storage errors
    }
  }, [slug]);

  function toggleReaction(id: ReactionId, color: string) {
    const wasPicked = picked[id];
    const nextPicked = { ...picked, [id]: !wasPicked };
    const nextCounts = {
      ...counts,
      [id]: Math.max(0, counts[id] + (wasPicked ? -1 : 1))
    };

    setPicked(nextPicked);
    setCounts(nextCounts);

    if (!wasPicked) {
      const pid = Date.now() + Math.random();
      setParticles((prev) => [...prev, { id: pid, label: '+1', color }]);
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => p.id !== pid));
      }, 850);
    }

    try {
      localStorage.setItem(
        `rant-reactions:${slug}`,
        JSON.stringify({ counts: nextCounts, picked: nextPicked })
      );
    } catch {
      // ignore storage errors
    }
  }

  return (
    <div className="relative flex flex-wrap items-center gap-3">
      {REACTIONS.map(({ id, label, icon: Icon, color }) => {
        const active = picked[id];
        return (
          <motion.button
            key={id}
            type="button"
            onClick={() => toggleReaction(id, color)}
            className="relative flex items-center gap-2 px-4 py-2.5 rounded-[18px] font-sans font-bold text-[13px] select-none"
            style={{
              background: active ? 'rgba(84,131,179,0.28)' : '#04173a',
              color: active ? '#ffffff' : '#C1E8FF',
              border: active
                ? `1.5px solid ${color}`
                : '1.5px solid rgba(193,232,255,0.16)',
              boxShadow: active
                ? `0 4px 0 rgba(2,16,36,0.9), 0 0 18px ${color}33`
                : '0 4px 0 #020e22'
            }}
            whileHover={{ y: -2, scale: 1.04 }}
            whileTap={{
              y: 3,
              scale: 0.94,
              boxShadow: '0 1px 0 #020e22'
            }}
            transition={DUO_SPRING}
          >
            <motion.span
              className="inline-flex"
              style={{ color }}
              animate={
                active ? { rotate: [0, -14, 14, 0], scale: [1, 1.3, 1] } : {}
              }
              transition={{ duration: 0.35 }}
            >
              <Icon size={16} weight={active ? 'fill' : 'bold'} />
            </motion.span>
            <span>{label}</span>
            <motion.span
              key={counts[id]}
              initial={{ scale: 1.35, y: -3 }}
              animate={{ scale: 1, y: 0 }}
              transition={DUO_SPRING}
              className="font-mono text-[12px] px-1.5 py-0.5 rounded-full"
              style={{
                background: 'rgba(193,232,255,0.12)',
                color
              }}
            >
              {counts[id]}
            </motion.span>
          </motion.button>
        );
      })}

      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            initial={{ opacity: 1, y: 0, scale: 0.8 }}
            animate={{ opacity: 0, y: -34, scale: 1.25 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.75, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 left-6 font-mono font-bold text-[13px]"
            style={{ color: p.color }}
          >
            {p.label}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  );
}

const CONFETTI_DOTS = [
  { x: -46, y: -34, color: '#E0B341', size: 8 },
  { x: -22, y: -50, color: '#7DD1A6', size: 6 },
  { x: 18, y: -52, color: '#C1E8FF', size: 7 },
  { x: 48, y: -30, color: '#5483B3', size: 8 },
  { x: -56, y: -6, color: '#C1E8FF', size: 6 },
  { x: 56, y: -8, color: '#E0B341', size: 6 }
];

/**
 * Celebratory Duolingo-style confetti burst when a reader finishes a rant.
 */
export function DuoConfettiBurst({ trigger }: { trigger: boolean }) {
  return (
    <AnimatePresence>
      {trigger && (
        <div className="pointer-events-none relative w-0 h-0 mx-auto">
          {CONFETTI_DOTS.map((dot, idx) => (
            <motion.span
              key={idx}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
              animate={{
                x: dot.x,
                y: dot.y,
                scale: [0, 1.25, 0.8],
                opacity: [1, 1, 0]
              }}
              transition={{
                duration: 0.85,
                delay: idx * 0.03,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="absolute rounded-full"
              style={{
                width: dot.size,
                height: dot.size,
                background: dot.color
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}
