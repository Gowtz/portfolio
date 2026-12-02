"use client";

import React, { useEffect, useRef } from "react";
import { experiences } from "@/content/experience";
import { registerGSAP } from "@/lib/animations/gsap";

export function ExperienceTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Timeline vertical line drawing
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: "top center",
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 70%",
              end: "bottom 80%",
              scrub: 1,
            },
          }
        );
      }

      // Experience items fade & slide
      gsap.fromTo(
        ".exp-item",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          stagger: 0.25,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 65%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      data-theme="light"
      className="relative w-full bg-[#F3F2EE] px-6 py-28 md:px-12 text-[#111111] border-t border-[#D6D4CE]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>04 // TIMELINE</span>
          <span>WORK HISTORY</span>
        </div>

        <div className="py-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight text-[#111111]">
            Engineering Experience
          </h2>
          <p className="mt-3 text-sm font-mono text-[#777777] max-w-xl">
            Track record across production consumer applications and full-stack software development.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-6 md:pl-12 border-l border-[#D6D4CE] ml-2 md:ml-4 space-y-16">
          {/* Animated active line overlay */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute top-0 left-[-1px] w-[2px] h-full bg-[#111111] will-change-transform"
          />

          {experiences.map((exp) => (
            <div key={exp.id} className="exp-item relative group">
              {/* Timeline node */}
              <div className="absolute -left-[31px] md:-left-[55px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#111111] bg-[#F3F2EE] transition-colors duration-300 group-hover:bg-[#111111]" />

              <div className="border border-[#D6D4CE] bg-[#F3F2EE] p-6 sm:p-8 md:p-10 transition-all duration-300 hover:border-[#111111] hover:bg-[#ECEAE4]">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 border-b border-[#D6D4CE] pb-4">
                  <div>
                    <h3 className="text-2xl font-medium text-[#111111] tracking-tight">
                      {exp.role}
                    </h3>
                    <p className="text-base text-[#444444] font-mono mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="font-mono text-xs text-[#777777] tracking-wider uppercase flex items-center gap-2">
                    {exp.current && (
                      <span className="inline-block h-2 w-2 rounded-full bg-[#84CC16]" />
                    )}
                    <span>
                      {exp.startDate} — {exp.endDate}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-base text-[#555555] font-light leading-relaxed max-w-3xl">
                  {exp.description}
                </p>

                {/* Responsibilities list */}
                <div className="mt-6 space-y-2 font-mono text-xs text-[#666666]">
                  <p className="text-[10px] text-[#8E8D88] uppercase tracking-wider mb-3">
                    CORE RESPONSIBILITIES &amp; SCOPE
                  </p>
                  {exp.responsibilities.map((resp, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <span className="text-[#999999] select-none">→</span>
                      <span className="text-[#333333] leading-relaxed">{resp}</span>
                    </div>
                  ))}
                </div>

                {/* Technologies */}
                <div className="mt-8 pt-6 border-t border-[#D6D4CE] flex flex-wrap items-center gap-3 font-mono text-xs text-[#777777]">
                  <span className="text-[10px] uppercase tracking-wider text-[#999999]">
                    STACK:
                  </span>
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 bg-[#E4E1DA] text-[#111111] text-[11px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
