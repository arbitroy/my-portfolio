'use client';

import { forwardRef, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { blogPosts, BLOG_TOPICS, type BlogPost, type BlogTopic } from '@/data/blogPosts';
import { DUO_EASE, DUO_SPRING, DuoAnchor, DuoSpiceMeter } from '@/components/ui/DuoMotions';
import { ArrowRightIcon } from '@phosphor-icons/react';

const RantCard = forwardRef<HTMLDivElement, { post: BlogPost; index: number }>(
  function RantCard({ post, index }, ref) {
    return (
      <motion.div
        ref={ref}
        layout
        initial={{ opacity: 0, y: 18, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55, delay: index * 0.06, ease: DUO_EASE }}
        whileHover={{ y: -8, scale: 1.015 }}
        whileTap={{ y: -2, scale: 0.98 }}
        className="h-full"
      >
      <Link
        href={`/blog/${post.slug}`}
        className="group flex flex-col justify-between h-full rounded-[24px] p-6 transition-shadow"
        style={{
          background: '#06224a',
          border: '1px solid rgba(193,232,255,0.14)',
          boxShadow: '0 6px 0 #020e22, 0 16px 36px rgba(0,0,0,0.34)',
          textDecoration: 'none'
        }}
      >
        <div>
          {/* Top metadata row */}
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

          {/* Title */}
          <h3
            className="font-clash font-semibold text-[22px] text-white leading-[1.15] mb-3 group-hover:text-pale transition-colors"
            style={{ letterSpacing: '-0.5px' }}
          >
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="font-sans text-[15px] leading-[1.7] text-muted mb-4">
            {post.excerpt}
          </p>
        </div>

        {/* Bottom row */}
        <div className="pt-4 border-t border-pale/10 flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] text-label">
            {post.date} · {post.readTime}
          </span>
          <span className="flex items-center gap-1.5 font-sans font-bold text-[13px] text-pale group-hover:translate-x-1 transition-transform">
            Read rant <ArrowRightIcon size={16}/>
          </span>
        </div>
      </Link>
    </motion.div>
  );
});

export default function BlogSection() {
  const [activeTopic, setActiveTopic] = useState<'All' | BlogTopic>('All');

  const visiblePosts =
    activeTopic === 'All'
      ? blogPosts.slice(0, 3)
      : blogPosts.filter((p) => p.topic === activeTopic).slice(0, 3);

  return (
    <section id="blog" style={{ padding: '90px 24px' }}>
      <div className="max-w-[1100px] mx-auto">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="font-mono font-bold text-[12px] text-label uppercase tracking-[4px] mb-3">
              05 / Field Notes &amp; Rants
            </p>
            <h2
              className="font-clash font-semibold text-white max-w-[660px]"
              style={{
                fontSize: 'clamp(32px, 4.5vw, 52px)',
                lineHeight: 1.05,
                letterSpacing: '-1.5px'
              }}
            >
              Unfiltered thoughts on life &amp; the world.
            </h2>
          </div>

          <DuoAnchor href="/blog" variant="pale" className="px-6 py-3.5 text-[14px] self-start flex items-center gap-1.5">
            All rants ({blogPosts.length}) <ArrowRightIcon size={16}/>
          </DuoAnchor>
        </div>

        {/* Duolingo-style sliding topic filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {BLOG_TOPICS.map((topic) => {
            const isSelected = activeTopic === topic;
            return (
              <motion.button
                key={topic}
                type="button"
                onClick={() => setActiveTopic(topic)}
                whileTap={{ scale: 0.94 }}
                className="relative px-4 py-2 rounded-[20px] font-sans font-bold text-[13px] transition-colors"
                style={{
                  color: isSelected ? '#021024' : '#C1E8FF',
                  background: isSelected ? 'transparent' : 'rgba(6,34,74,0.75)',
                  border: '1px solid rgba(193,232,255,0.14)'
                }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="homeBlogFilter"
                    transition={DUO_SPRING}
                    className="absolute inset-0 rounded-[20px] bg-pale"
                    style={{ zIndex: 0 }}
                  />
                )}
                <span className="relative z-10">{topic}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Cards grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {visiblePosts.map((post, index) => (
              <RantCard key={post.slug} post={post} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
