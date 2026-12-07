'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useSpring } from 'framer-motion';
import type { BlogPost } from '@/data/blogPosts';
import {
  DUO_EASE,
  DUO_SPRING,
  DuoAnchor,
  DuoConfettiBurst,
  DuoReactionBar,
  DuoSpiceMeter
} from '@/components/ui/DuoMotions';

interface Props {
  post: BlogPost;
  prevPost: BlogPost | null;
  nextPost: BlogPost | null;
}

export default function BlogPostView({ post, prevPost, nextPost }: Props) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 28,
    restDelta: 0.001
  });
  const [celebrated, setCelebrated] = useState(false);

  return (
    <article className="min-h-screen" style={{ padding: '130px 24px 100px' }}>
      <div className="max-w-[780px] mx-auto">
          {/* Top navigation */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: DUO_EASE }}
            className="flex flex-wrap items-center justify-between gap-3 mb-8"
          >
            <DuoAnchor href="/blog" variant="ghost" className="px-5 py-2.5 text-[13px]">
              ← All rants
            </DuoAnchor>
            <span className="font-mono text-[12px] text-label">
              {post.date} · {post.readTime}
            </span>
          </motion.div>

          {/* Header card */}
          <motion.header
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: DUO_EASE }}
            className="rounded-[28px] p-7 sm:p-9 mb-8"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.16)',
              boxShadow: '0 6px 0 #020e22, 0 22px 48px rgba(0,0,0,0.38)'
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
              <span
                className="px-3.5 py-1.5 rounded-full font-mono font-bold text-[11px] uppercase tracking-[1.5px]"
                style={{
                  background: post.accent.pillBg,
                  color: post.accent.pillText
                }}
              >
                {post.topic}
              </span>
              <DuoSpiceMeter level={post.spiceLevel} />
            </div>

            <h1
              className="font-clash font-semibold text-white mb-5"
              style={{
                fontSize: 'clamp(30px, 4.5vw, 46px)',
                lineHeight: 1.05,
                letterSpacing: '-1.5px'
              }}
            >
              {post.title}
            </h1>

            {/* Hot take callout */}
            <div
              className="rounded-[18px] px-5 py-4"
              style={{
                background: '#04173a',
                border: '1px solid rgba(193,232,255,0.12)'
              }}
            >
              <p className="font-mono font-bold text-[11px] uppercase tracking-[2px] text-gold mb-1">
                Hot Take
              </p>
              <p className="font-sans text-[15px] text-pale leading-[1.7]">
                {post.hotTake}
              </p>
            </div>
          </motion.header>

          {/* Body blocks */}
          <div
            className="rounded-[28px] p-7 sm:p-9 space-y-6 mb-10"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.14)',
              boxShadow: '0 14px 36px rgba(0,0,0,0.32)'
            }}
          >
            {post.blocks.map((block, idx) => {
              if (block.type === 'paragraph') {
                return (
                  <motion.p
                    key={idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: 0.03, ease: DUO_EASE }}
                    className="font-sans text-[16px] leading-[1.7] text-pale"
                  >
                    {block.text}
                  </motion.p>
                );
              }

              if (block.type === 'quote') {
                return (
                  <motion.blockquote
                    key={idx}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: DUO_EASE }}
                    className="rounded-[20px] p-6 my-2"
                    style={{
                      background: '#04173a',
                      borderLeft: '4px solid #C1E8FF',
                      borderTop: '1px solid rgba(193,232,255,0.12)',
                      borderRight: '1px solid rgba(193,232,255,0.12)',
                      borderBottom: '1px solid rgba(193,232,255,0.12)'
                    }}
                  >
                    <p
                      className="font-clash font-semibold text-[20px] leading-[1.35] text-white"
                      style={{ letterSpacing: '-0.4px' }}
                    >
                      “{block.text}”
                    </p>
                  </motion.blockquote>
                );
              }

              return (
                <motion.ul
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.5, ease: DUO_EASE }}
                  className="rounded-[20px] p-5 space-y-2.5"
                  style={{
                    background: '#04173a',
                    border: '1px solid rgba(193,232,255,0.12)'
                  }}
                >
                  {block.items.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 font-sans text-[15px] leading-[1.7] text-muted"
                    >
                      <span
                        className="mt-2 w-2 h-2 rounded-full shrink-0"
                        style={{ background: '#7DD1A6' }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </motion.ul>
              );
            })}
          </div>

          {/* Celebratory Duolingo-style finish & reaction card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            onViewportEnter={() => setCelebrated(true)}
            transition={{ duration: 0.6, ease: DUO_EASE }}
            className="rounded-[26px] p-6 sm:p-8 mb-10"
            style={{
              background: 'linear-gradient(135deg, #06224a, #0a3a73)',
              border: '1px solid rgba(193,232,255,0.2)',
              boxShadow: '0 6px 0 #020e22, 0 20px 44px rgba(0,0,0,0.4)'
            }}
          >
            <DuoConfettiBurst trigger={celebrated} />
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono font-bold text-[11px] uppercase tracking-[2px] text-term-green">
                ✓ Rant complete
              </span>
            </div>
            <h2 className="font-clash font-semibold text-[22px] text-white mb-2">
              Agree, disagree, or feel the same?
            </h2>
            <p className="font-sans text-[14px] text-muted mb-5">
              Tap a reaction below — saved right in your browser.
            </p>
            <DuoReactionBar slug={post.slug} />
          </motion.div>

          {/* Next / Prev navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevPost ? (
              <motion.div whileHover={{ y: -4 }} transition={DUO_SPRING}>
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="block rounded-[22px] p-5 h-full"
                  style={{
                    background: '#06224a',
                    border: '1px solid rgba(193,232,255,0.14)',
                    boxShadow: '0 4px 0 #020e22',
                    textDecoration: 'none'
                  }}
                >
                  <p className="font-mono text-[11px] text-label uppercase tracking-[2px] mb-1">
                    ← Previous
                  </p>
                  <p className="font-clash font-semibold text-[17px] text-white leading-snug">
                    {prevPost.title}
                  </p>
                </Link>
              </motion.div>
            ) : (
              <div />
            )}

            {nextPost && (
              <motion.div whileHover={{ y: -4 }} transition={DUO_SPRING}>
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="block rounded-[22px] p-5 h-full text-right"
                  style={{
                    background: '#06224a',
                    border: '1px solid rgba(193,232,255,0.14)',
                    boxShadow: '0 4px 0 #020e22',
                    textDecoration: 'none'
                  }}
                >
                  <p className="font-mono text-[11px] text-label uppercase tracking-[2px] mb-1">
                    Next →
                  </p>
                  <p className="font-clash font-semibold text-[17px] text-white leading-snug">
                    {nextPost.title}
                  </p>
                </Link>
              </motion.div>
            )}
          </div>
        </div>

      {/* Fixed Duolingo-style reading progress bar (placed after main content so Next.js auto-scrolls cleanly) */}
      <div
        className="fixed top-0 left-0 right-0 h-[5px] z-[60] pointer-events-none"
        style={{ background: 'rgba(6,34,74,0.7)' }}
      >
        <motion.div
          className="h-full origin-left rounded-r-full"
          style={{
            scaleX,
            background: 'linear-gradient(90deg, #5483B3, #C1E8FF, #7DD1A6)'
          }}
        />
      </div>
    </article>
  );
}
