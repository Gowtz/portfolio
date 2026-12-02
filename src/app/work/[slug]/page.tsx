import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllProjects, getProjectBySlug } from "@/content/projects";
import { MarkdownContent } from "@/components/markdown/MarkdownContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjects().map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    alternates: {
      canonical: `/work/${slug}`,
    },
    openGraph: {
      title: `${project.title} — Case Study | Gowtham V`,
      description: project.shortDescription,
      type: "article",
      url: `/work/${slug}`,
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const projects = getAllProjects();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = projects[projectIndex];
  const cs = project.caseStudy;
  const nextProject = projects[(projectIndex + 1) % projects.length];

  return (
    <main className="min-h-screen bg-[#F3F2EE] text-[#111111] pt-24 pb-20 selection:bg-[#111111] selection:text-[#F3F2EE]">
      <article className="mx-auto max-w-5xl px-6 md:px-12">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <Link
            href="/#work"
            className="hover:text-[#111111] transition-colors inline-flex items-center gap-2"
          >
            <span>←</span>
            <span>BACK TO SELECTED WORK</span>
          </Link>
          <span>
            {project.number} / 0{projects.length}
          </span>
        </div>

        {/* Header Title & Role */}
        <header className="py-16 space-y-6">
          <div className="font-mono text-xs text-[#777777] tracking-widest uppercase flex items-center gap-3">
            <span className="text-[#111111] font-semibold">{project.category}</span>
            <span>/</span>
            <span>{project.year || "2024"}</span>
            {project.role && (
              <>
                <span>/</span>
                <span>{project.role}</span>
              </>
            )}
          </div>

          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tighter text-[#111111]">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl text-[#555555] font-light leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          {/* Action Links */}
          <div className="pt-4 flex flex-wrap items-center gap-4 font-mono text-xs uppercase tracking-wider">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-[#111111] text-[#F3F2EE] inline-flex items-center gap-2 hover:bg-[#292929] transition-colors"
              >
                <span>VIEW REPOSITORY</span>
                <span>↗</span>
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 border border-[#111111] text-[#111111] inline-flex items-center gap-2 hover:bg-[#111111] hover:text-[#F3F2EE] transition-colors"
              >
                <span>LIVE SYSTEM</span>
                <span>↗</span>
              </a>
            )}
          </div>
        </header>

        {/* Primary Schematic Visual */}
        {project.images.length > 0 && (
          <figure className="my-8 border border-[#D6D4CE] bg-[#111111] overflow-hidden">
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.images[0].src}
                alt={project.images[0].alt}
                fill
                priority
                className="object-contain p-4 md:p-8"
              />
            </div>
            {project.images[0].caption && (
              <figcaption className="border-t border-[#292929] bg-[#141414] px-6 py-3 font-mono text-xs text-[#8E8D88]">
                FIGURE 1.0 // {project.images[0].caption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Tech Stack Bar */}
        <section className="border-y border-[#D6D4CE] py-6 my-12 grid grid-cols-1 sm:grid-cols-12 gap-4 font-mono text-xs">
          <span className="sm:col-span-3 text-[#777777] uppercase tracking-wider">
            TECHNOLOGY STACK
          </span>
          <div className="sm:col-span-9 flex flex-wrap gap-2">
            {project.technologies.map((t) => (
              <span key={t} className="px-2.5 py-1 bg-[#ECEAE4] text-[#111111] text-[11px]">
                {t}
              </span>
            ))}
          </div>
        </section>

        {/* Detailed Case Study Sections */}
        {cs && (
          <div className="space-y-16 py-8">
            {/* The Problem */}
            {cs.problem && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  01 // THE PROBLEM
                </div>
                <div className="md:col-span-8 text-base md:text-lg text-[#333333] font-light leading-relaxed">
                  {cs.problem}
                </div>
              </section>
            )}

            {/* The Idea */}
            {cs.idea && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  02 // THE IDEA
                </div>
                <div className="md:col-span-8 text-base md:text-lg text-[#333333] font-light leading-relaxed">
                  {cs.idea}
                </div>
              </section>
            )}

            {/* What I Built */}
            {cs.built && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  03 // WHAT I BUILT
                </div>
                <div className="md:col-span-8 text-base md:text-lg text-[#333333] font-light leading-relaxed">
                  {cs.built}
                </div>
              </section>
            )}

            {/* Architecture */}
            {cs.architecture && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  04 // ARCHITECTURE
                </div>
                <div className="md:col-span-8 font-mono text-xs text-[#444444] whitespace-pre-line leading-relaxed bg-[#ECEAE4] p-6 border border-[#D6D4CE]">
                  {cs.architecture}
                </div>
              </section>
            )}

            {/* Secondary Visual if present */}
            {project.images.length > 1 && (
              <figure className="my-8 border border-[#D6D4CE] bg-[#111111] overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={project.images[1].src}
                    alt={project.images[1].alt}
                    fill
                    className="object-contain p-4 md:p-8"
                  />
                </div>
                {project.images[1].caption && (
                  <figcaption className="border-t border-[#292929] bg-[#141414] px-6 py-3 font-mono text-xs text-[#8E8D88]">
                    FIGURE 2.0 // {project.images[1].caption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Custom Deep Sections (Code Snippets etc.) */}
            {cs.sections &&
              cs.sections.map((sec, idx) => (
                <section
                  key={idx}
                  className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12"
                >
                  <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                    DEEP DIVE // {sec.title}
                  </div>
                  <div className="md:col-span-8 space-y-4">
                    {sec.subtitle && (
                      <h4 className="text-xl font-medium text-[#111111]">{sec.subtitle}</h4>
                    )}
                    <p className="text-base text-[#444444] font-light leading-relaxed">
                      {sec.content}
                    </p>
                    {sec.codeSnippet && (
                      <div className="border border-[#2D2D2D] bg-[#141414] text-[#F3F2EE] p-4 font-mono text-xs overflow-x-auto">
                        {sec.codeSnippet.filename && (
                          <div className="text-[10px] text-[#777777] pb-2 mb-2 border-b border-[#292929]">
                            {sec.codeSnippet.filename}
                          </div>
                        )}
                        <pre>
                          <code>{sec.codeSnippet.code}</code>
                        </pre>
                      </div>
                    )}
                  </div>
                </section>
              ))}

            {/* Challenges */}
            {cs.challenges && cs.challenges.length > 0 && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 border-b border-[#D6D4CE] pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  05 // CHALLENGES
                </div>
                <div className="md:col-span-8 space-y-3 font-mono text-xs text-[#555555]">
                  {cs.challenges.map((ch, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-[#111111] font-bold">[{i + 1}]</span>
                      <span className="leading-relaxed text-[#333333]">{ch}</span>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Results */}
            {cs.results && (
              <section className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12">
                <div className="md:col-span-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  06 // RESULT
                </div>
                <div className="md:col-span-8 text-base md:text-lg text-[#333333] font-light leading-relaxed">
                  {cs.results}
                </div>
              </section>
            )}
          </div>
        )}

        {/* Optional Markdown Body Content */}
        {project.content && (
          <div className="border-t border-[#D6D4CE] pt-12 text-editorial space-y-2 font-serif">
            <MarkdownContent content={project.content} />
          </div>
        )}

        {/* Footer Next Project Link */}
        <div className="border-t border-[#111111] pt-12 mt-12 flex items-center justify-between">
          <Link
            href="/#work"
            className="font-mono text-xs text-[#777777] hover:text-[#111111] uppercase tracking-wider"
          >
            ← ALL PROJECTS
          </Link>
          <Link
            href={`/work/${nextProject.slug}`}
            className="group flex items-center gap-3 text-right"
          >
            <div className="space-y-1">
              <span className="block font-mono text-[10px] text-[#777777] uppercase tracking-widest">
                NEXT PROJECT
              </span>
              <span className="text-lg font-medium text-[#111111] group-hover:underline">
                {nextProject.title}
              </span>
            </div>
            <span className="font-mono text-lg text-[#111111] transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
      </article>
    </main>
  );
}
