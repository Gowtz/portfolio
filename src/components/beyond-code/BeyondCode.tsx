"use client";

import React from "react";
import Image from "next/image";
import { interests } from "@/content/interests";

export function BeyondCode() {
  return (
    <section
      id="beyond-code"
      data-theme="dark"
      className="relative w-full bg-[#111111] text-[#F3F2EE] border-t border-[#292929] selection:bg-[#F3F2EE] selection:text-[#111111]"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 pt-28 pb-12 border-b border-[#292929]">
        <div className="flex items-center justify-between font-mono text-xs text-[#777777] uppercase tracking-widest pb-4">
          <span>06 // PURSUITS &amp; CRAFT</span>
          <span>BEYOND CODE (03)</span>
        </div>
        <div className="pt-4 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-light uppercase tracking-tight text-[#F3F2EE]">
            Visual Chapters
          </h2>
          <p className="font-mono text-xs text-[#8E8D88] tracking-wider max-w-md">
            The disciplines, engineering explorations, and high-velocity pursuits that shape how I
            think and build.
          </p>
        </div>
      </div>

      {/* Chapters Spread */}
      <div className="mx-auto max-w-7xl divide-y divide-[#292929]">
        {interests.map((chapter) => (
          <div
            key={chapter.id}
            className="px-6 md:px-12 py-20 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Visual Graphic */}
            <div className="lg:col-span-6 order-2 lg:order-1">
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#2D2D2D] bg-[#161616]">
                {chapter.image && (
                  <Image
                    src={chapter.image.src}
                    alt={chapter.image.alt}
                    fill
                    className="object-contain p-4 transition-transform duration-700 hover:scale-105"
                  />
                )}
                {/* Visual coordinate badge */}
                <div className="absolute top-2 left-2 font-mono text-[9px] text-[#555555]">
                  CHAPTER // {chapter.number}
                </div>
              </div>
            </div>

            {/* Narrative Content */}
            <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-3 font-mono text-xs text-[#84CC16] tracking-widest uppercase">
                <span>CHAPTER {chapter.number}</span>
                <span className="text-[#444444]">/</span>
                <span className="text-[#AAAAAA]">{chapter.title}</span>
              </div>

              <h3 className="text-3xl sm:text-4xl lg:text-5xl font-light text-[#F3F2EE] tracking-tight">
                {chapter.title}
              </h3>

              <p className="font-mono text-xs text-[#8E8D88] tracking-wider uppercase">
                {chapter.subtitle}
              </p>

              <p className="text-base sm:text-lg text-[#AAAAAA] font-light leading-relaxed">
                {chapter.description}
              </p>

              {/* Specific details */}
              <div className="space-y-2 pt-2 font-mono text-xs text-[#888888]">
                {chapter.details.map((detail, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <span className="text-[#84CC16]">→</span>
                    <span className="text-[#CCCCCC]">{detail}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div className="pt-4 flex flex-wrap gap-2 font-mono text-[11px]">
                {chapter.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 bg-[#1A1A1A] border border-[#2D2D2D] text-[#8E8D88]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
