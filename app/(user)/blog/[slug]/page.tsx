import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { blogPosts } from '@/data/blogPosts';
import BlogPostView from '@/components/blog/BlogPostView';

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) {
    return { title: 'Post not found — Austine Ndauwa' };
  }
  return {
    title: `${post.title} — Austine Ndauwa`,
    description: post.excerpt
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const index = blogPosts.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const post = blogPosts[index];
  const prevPost = index > 0 ? blogPosts[index - 1] : null;
  const nextPost = index < blogPosts.length - 1 ? blogPosts[index + 1] : null;

  return <BlogPostView post={post} prevPost={prevPost} nextPost={nextPost} />;
}
