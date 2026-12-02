import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllBlogPosts, getBlogPostBySlug } from "@/content/blog";
import { MarkdownContent } from "@/components/markdown/MarkdownContent";
import { SITE_URL } from "@/lib/site";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllBlogPosts().map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      modifiedTime: post.updatedAt,
      tags: post.tags,
      url: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    url: `${SITE_URL}/blog/${post.slug}`,
    keywords: post.tags.join(", "),
    author: {
      "@type": "Person",
      name: "Gowtham V",
      url: SITE_URL,
    },
  };

  return (
    <main className="min-h-screen bg-[#F3F2EE] text-[#111111] pt-28 pb-20 selection:bg-[#111111] selection:text-[#F3F2EE]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="mx-auto max-w-3xl px-6 md:px-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <Link
            href="/blog"
            className="hover:text-[#111111] transition-colors inline-flex items-center gap-2"
          >
            <span>←</span>
            <span>BACK TO ALL NOTES</span>
          </Link>
          <span>{post.category}</span>
        </div>

        {/* Article Header */}
        <header className="py-14 space-y-4">
          <div className="flex items-center gap-4 font-mono text-xs text-[#777777] uppercase tracking-wider">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span>·</span>
            <span>{post.readingTime}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-normal tracking-tight text-[#111111] leading-tight">
            {post.title}
          </h1>

          <p className="text-lg sm:text-xl text-[#666666] font-light leading-relaxed pt-2">
            {post.excerpt}
          </p>

          <div className="pt-4 flex flex-wrap gap-2 font-mono text-[11px] text-[#777777]">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 bg-[#ECEAE4] text-[#333333]">
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Divider */}
        <div className="border-t border-[#111111] my-8" />

        {/* Body Content */}
        <div className="text-editorial space-y-2 font-serif">
          <MarkdownContent content={post.content} />
        </div>

        {/* Footer author note */}
        <div className="border-t border-[#D6D4CE] mt-16 pt-8 font-mono text-xs text-[#777777] flex items-center justify-between">
          <span>WRITTEN BY GOWTHAM V</span>
          <Link href="/blog" className="hover:text-[#111111]">
            MORE WRITING →
          </Link>
        </div>
      </article>
    </main>
  );
}
