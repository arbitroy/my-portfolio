import type { Metadata } from 'next';
import BlogFeed from '@/components/blog/BlogFeed';

export const metadata: Metadata = {
  title: 'Blog & Rants — Austine Ndauwa',
  description:
    'Unfiltered thoughts, essays, and late-night rants about life, tech, and the world.'
};

export default function BlogPage() {
  return <BlogFeed />;
}
