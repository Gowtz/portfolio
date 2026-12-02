"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/content/types";

interface SelectedWorkProps {
  projects: Project[];
}

export function SelectedWork({ projects }: SelectedWorkProps) {
  return (
    <section
      id="work"
      data-theme="dark"
      className="relative w-full bg-[#111111] text-[#F3F2EE] selection:bg-[#F3F2EE] selection:text-[#111111]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 pt-24 pb-12 border-b border-[#292929]">
        <div className="flex items-center justify-between font-mono text-xs text-[#777777] uppercase tracking-widest pb-4">
          <span>01 // SELECTED WORK</span>
          <span>SIGNATURE SYSTEMS ({projects.length})</span>
        </div>
        <div className="pt-4 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light uppercase tracking-tight text-[#F3F2EE]">
            Featured Projects
          </h2>
          <p className="font-mono text-xs text-[#8E8D88] tracking-wider max-w-md">
            Architected, engineered, and deployed across software, protocols, local AI, and physical
            computing.
          </p>
        </div>
      </div>

      {/* 
        Projects List:
        - Mobile (< 768px): Vertically stacked (Image top, description bottom)
        - Desktop / Tablet (>= 768px): Side-by-side horizontal item layout (Image on LEFT, Description on RIGHT)
      */}
      <div className="mx-auto max-w-7xl divide-y divide-[#292929]">
        {projects.map((proj, idx) => {
          const primaryImage = proj.images[0];
          return (
            <div
              key={proj.id}
              id={`project-step-${idx}`}
              className="px-6 md:px-12 py-16 lg:py-24 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-16 items-center"
            >
              {/* Image Column: LEFT side */}
              <div className="md:col-span-6 w-full">
                <Link
                  href={`/work/${proj.slug}`}
                  data-cursor="view"
                  className="group relative block aspect-[16/10] w-full overflow-hidden border border-[#2D2D2D] bg-[#161616] transition-colors hover:border-[#777777]"
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={primaryImage.src}
                      alt={primaryImage.alt}
                      fill
                      priority={idx < 2}
                      className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Corner Reticles */}
                  <div className="absolute top-2 left-2 font-mono text-[9px] text-[#555555]">
                    + {proj.number}
                  </div>
                  <div className="absolute top-2 right-2 font-mono text-[9px] text-[#555555]">
                    STAGE // VIEW
                  </div>
                  <div className="absolute bottom-2 left-2 font-mono text-[9px] text-[#555555]">
                    {proj.category}
                  </div>
                </Link>

                {/* Subtitle / Caption */}
                {primaryImage.caption && (
                  <div className="mt-3 font-mono text-[11px] text-[#666666] flex items-center justify-between">
                    <span className="truncate max-w-[360px]">{primaryImage.caption}</span>
                    <span className="text-[#84CC16] text-[10px]">PREVIEW</span>
                  </div>
                )}
              </div>

              {/* Description & Details Column: RIGHT side */}
              <div className="md:col-span-6 flex flex-col justify-center space-y-6">
                {/* Meta header */}
                <div className="flex items-center gap-3 font-mono text-xs text-[#777777] uppercase tracking-widest">
                  <span className="text-[#84CC16] font-semibold">{proj.number}</span>
                  <span>/</span>
                  <span>{proj.category}</span>
                  {proj.year && (
                    <>
                      <span>/</span>
                      <span>{proj.year}</span>
                    </>
                  )}
                </div>

                {/* Title */}
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light uppercase tracking-tight text-[#F3F2EE]">
                  <Link
                    href={`/work/${proj.slug}`}
                    className="hover:text-[#FFFFFF] transition-colors"
                  >
                    {proj.title}
                  </Link>
                </h3>

                {/* Description */}
                <p className="text-base sm:text-lg text-[#AAAAAA] font-light leading-relaxed">
                  {proj.description}
                </p>

                {/* Technology Stack */}
                <div className="space-y-3 font-mono text-xs pt-2">
                  <p className="text-[10px] text-[#666666] uppercase tracking-wider">
                    ENGINEERING SPECIFICATIONS
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-[#1A1A1A] border border-[#2D2D2D] text-[#CCCCCC] text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Actions & Links */}
                <div className="pt-4 flex flex-wrap items-center gap-6 font-mono text-xs tracking-wider uppercase">
                  <Link
                    href={`/work/${proj.slug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#F3F2EE] text-[#111111] font-medium transition-all duration-300 hover:bg-[#FFFFFF]"
                  >
                    <span>VIEW CASE STUDY</span>
                    <span>↗</span>
                  </Link>

                  {proj.links.github && (
                    <a
                      href={proj.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#8E8D88] hover:text-[#F3F2EE] transition-colors py-2"
                    >
                      <span>GITHUB</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  )}

                  {proj.links.live && (
                    <a
                      href={proj.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#8E8D88] hover:text-[#F3F2EE] transition-colors py-2"
                    >
                      <span>LIVE DEMO</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
