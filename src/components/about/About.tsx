"use client";

import React, { useEffect, useRef } from "react";
import { registerGSAP } from "@/lib/animations/gsap";

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-reveal",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 75%",
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={containerRef}
      data-theme="light"
      className="relative w-full bg-[#F3F2EE] px-6 py-28 md:px-12 text-[#111111] border-t border-[#D6D4CE]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>02 // PHILOSOPHY</span>
          <span>CONCEPT → REALITY</span>
        </div>

        {/* Large Statement */}
        <div className="py-16 md:py-24">
          <h2 className="about-reveal text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-normal tracking-tight text-[#111111] max-w-5xl leading-[1.15]">
            Software &amp; AI engineer who likes{" "}
            <span className="font-serif italic font-normal text-[#444444]">building things</span> and{" "}
            <span className="font-mono text-2xl sm:text-4xl md:text-5xl font-light text-[#777777]">
              [figuring out how they work]
            </span>
            .
          </h2>
        </div>

        {/* Editorial 2-Column Supporting Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-[#D6D4CE] pt-16">
          <div className="about-reveal md:col-span-5 font-mono text-xs text-[#777777] tracking-widest uppercase space-y-4">
            <p className="text-[#111111] font-semibold text-sm">THE INTERSECTION</p>
            <p className="leading-relaxed">
              Software is not an isolated discipline. It exists in constant dialogue with
              underlying networks, operating system kernels, silicon architectures, and physical
              interfaces.
            </p>
            <div className="pt-6 border-t border-[#D6D4CE] space-y-2 text-[11px]">
              <div className="flex justify-between">
                <span>APPROACH</span>
                <span className="text-[#111111]">FIRST PRINCIPLES</span>
              </div>
              <div className="flex justify-between">
                <span>METHOD</span>
                <span className="text-[#111111]">SYSTEMATIC DECONSTRUCTION</span>
              </div>
              <div className="flex justify-between">
                <span>VELOCITY</span>
                <span className="text-[#111111]">RAPID ITERATION</span>
              </div>
            </div>
          </div>

          <div className="about-reveal md:col-span-7 space-y-8 text-lg sm:text-xl font-light text-[#444444] leading-relaxed">
            <p>
              I&apos;m interested in the space between software, AI and hardware. I enjoy taking an
              idea, understanding the underlying problem and turning it into something that actually
              works.
            </p>
            <p className="text-base sm:text-lg text-[#666666]">
              From web applications and backend systems to mobile apps, local AI experiments and
              custom hardware, I like exploring different layers of technology. Rather than stopping
              at high-level abstractions, I dig into the protocol buffers, memory allocations, and
              soldering pads that make them reliable.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
