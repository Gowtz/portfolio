import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getAllBlogPosts } from "@/content/blog";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Engineering Notes & Technical Writing",
  description:
    "Deep dives, systems explorations, hardware teardowns, and development lessons by Gowtham V.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Engineering Notes & Technical Writing | Gowtham V",
    description: "Systems, Hardware, AI, and Architecture articles by Gowtham V.",
    url: "/blog",
  },
};

export default function BlogIndexPage() {
  const blogPosts = getAllBlogPosts();

  return (
    <main className="min-h-screen bg-[#F3F2EE] text-[#111111] pt-28 pb-20 selection:bg-[#111111] selection:text-[#F3F2EE]">
      <div className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Header */}
        <div className="border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest flex items-center justify-between">
          <Link href="/" className="hover:text-[#111111] transition-colors">
            ← HOME
          </Link>
          <span>ENGINEERING DISPATCHES ({blogPosts.length})</span>
        </div>

        <div className="py-16 space-y-4">
          <p className="font-mono text-xs text-[#777777] uppercase tracking-widest">
            WRITING &amp; SYSTEMS ANALYSIS
          </p>
          <h1 className="text-4xl sm:text-6xl font-extrabold uppercase tracking-tight text-[#111111]">
            Engineering Notes
          </h1>
          <p className="text-lg text-[#555555] font-light max-w-2xl leading-relaxed">
            Technical breakdowns, systems implementations, firmware architecture, and lessons
            learned building across software and hardware.
          </p>
        </div>

        {/* Blog Post List */}
        <div className="border-t border-[#111111] divide-y divide-[#D6D4CE]">
          {blogPosts.map((post) => (
            <article key={post.slug} className="group py-10 transition-colors hover:bg-[#ECEAE4]">
              <Link href={`/blog/${post.slug}`} className="block">
                <div className="flex items-center gap-4 font-mono text-xs text-[#777777] uppercase tracking-wider mb-3">
                  <span className="text-[#111111] font-semibold">{post.category}</span>
                  <span>/</span>
                  <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                  <span>/</span>
                  <span>{post.readingTime}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-normal text-[#111111] tracking-tight group-hover:translate-x-1 transition-transform duration-300">
                  {post.title}
                </h2>

                <p className="mt-4 text-base text-[#555555] font-light leading-relaxed max-w-3xl">
                  {post.excerpt}
                </p>

                <div className="mt-6 flex flex-wrap gap-2 font-mono text-[11px] text-[#777777]">
                  {post.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-[#E4E1DA] text-[#333333]">
                      #{tag}
                    </span>
                  ))}
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
