'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts, BLOG_TOPICS, type BlogTopic } from '@/data/blogPosts';
import {
  DUO_EASE,
  DUO_SPRING,
  DuoAnchor,
  DuoSpiceMeter
} from '@/components/ui/DuoMotions';
import { FireIcon } from '@phosphor-icons/react';

export default function BlogFeed() {
  const [topic, setTopic] = useState<'All' | BlogTopic>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogPosts.filter((post) => {
      const matchesTopic = topic === 'All' || post.topic === topic;
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.hotTake.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [topic, query]);

  return (
    <section className="min-h-screen" style={{ padding: '130px 24px 100px' }}>
      <div className="max-w-[1000px] mx-auto">
        {/* Top bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: DUO_EASE }}
          className="flex flex-wrap items-center justify-between gap-4 mb-6"
        >
          <DuoAnchor href="/" variant="ghost" className="px-5 py-2.5 text-[13px]">
            ← Back home
          </DuoAnchor>

          {/* Duolingo-style streak/counter pill */}
          <motion.div
            whileHover={{ scale: 1.06, rotate: [-1, 1, 0] }}
            transition={DUO_SPRING}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full font-mono font-bold text-[12px]"
            style={{
              background: 'rgba(224, 179, 65, 0.14)',
              border: '1px solid rgba(224, 179, 65, 0.35)',
              color: '#E0B341'
            }}
          >
            <span><FireIcon size={32} /></span>
            <span>{blogPosts.length} rants logged</span>
          </motion.div>
        </motion.div>

        {/* Title block */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05, ease: DUO_EASE }}
          className="mb-10"
        >
          <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
            Blog · Life &amp; The World
          </p>
          <h1
            className="font-clash font-semibold text-white mb-4"
            style={{
              fontSize: 'clamp(34px, 5vw, 56px)',
              lineHeight: 1.05,
              letterSpacing: '-1.5px'
            }}
          >
            Things I had to get off my chest.
          </h1>
          <p className="font-sans text-[16px] leading-[1.7] text-pale max-w-[600px]">
            Short essays, late-night observations, and honest rants about
            modern life, tech, and how the world works.
          </p>
        </motion.div>

        {/* Filter + Search controls */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: DUO_EASE }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
        >
          <div className="flex flex-wrap gap-2">
            {BLOG_TOPICS.map((t) => {
              const active = topic === t;
              return (
                <motion.button
                  key={t}
                  type="button"
                  onClick={() => setTopic(t)}
                  whileTap={{ scale: 0.94 }}
                  className="relative px-4 py-2 rounded-[20px] font-sans font-bold text-[13px]"
                  style={{
                    color: active ? '#021024' : '#C1E8FF',
                    background: active ? 'transparent' : 'rgba(6,34,74,0.75)',
                    border: '1px solid rgba(193,232,255,0.14)'
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="blogPageFilter"
                      transition={DUO_SPRING}
                      className="absolute inset-0 rounded-[20px] bg-pale"
                    />
                  )}
                  <span className="relative z-10">{t}</span>
                </motion.button>
              );
            })}
          </div>

          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search rants..."
            aria-label="Search rants"
            className="w-full sm:w-[240px] px-4 py-2.5 rounded-[18px] font-sans text-[14px] text-white placeholder:text-label/70 focus:outline-none focus:ring-2 focus:ring-pale/40"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.18)'
            }}
          />
        </motion.div>

        {/* Rants list */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((post, idx) => (
              <motion.div
                key={post.slug}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: DUO_EASE
                }}
                whileHover={{ y: -7, scale: 1.015 }}
                whileTap={{ y: -1, scale: 0.98 }}
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between h-full rounded-[26px] p-6"
                  style={{
                    background: '#06224a',
                    border: '1px solid rgba(193,232,255,0.14)',
                    boxShadow: '0 6px 0 #020e22, 0 18px 40px rgba(0,0,0,0.35)',
                    textDecoration: 'none'
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span
                        className="px-3 py-1 rounded-full font-mono font-bold text-[11px] uppercase tracking-[1px]"
                        style={{
                          background: post.accent.pillBg,
                          color: post.accent.pillText
                        }}
                      >
                        {post.topic}
                      </span>
                      <DuoSpiceMeter level={post.spiceLevel} />
                    </div>

                    <h2
                      className="font-clash font-semibold text-[22px] text-white leading-[1.15] mb-3 group-hover:text-pale transition-colors"
                      style={{ letterSpacing: '-0.5px' }}
                    >
                      {post.title}
                    </h2>

                    <p className="font-sans text-[15px] leading-[1.7] text-muted mb-4">
                      {post.excerpt}
                    </p>

                    {/* Hot take preview */}
                    <div
                      className="rounded-[16px] px-4 py-3 mb-5"
                      style={{
                        background: '#04173a',
                        border: '1px solid rgba(193,232,255,0.10)'
                      }}
                    >
                      <p className="font-mono text-[11px] uppercase tracking-[2px] text-label mb-1">
                        TL;DR Hot Take
                      </p>
                      <p className="font-sans text-[14px] text-pale leading-[1.6]">
                        “{post.hotTake}”
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-pale/10 flex items-center justify-between">
                    <span className="font-mono text-[12px] text-label">
                      {post.date} · {post.readTime}
                    </span>
                    <span className="font-sans font-bold text-[14px] text-pale group-hover:translate-x-1 transition-transform">
                      Open →
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center rounded-[26px] p-12 mt-4"
            style={{
              background: '#06224a',
              border: '1px solid rgba(193,232,255,0.14)'
            }}
          >
            <p className="font-clash font-semibold text-[22px] text-white mb-2">
              No rants matched “{query}”
            </p>
            <p className="font-sans text-[15px] text-muted">
              Try another keyword or switch back to All topics.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
