"use client";

import React, { useEffect, useRef } from "react";
import { explorations } from "@/content/exploring";
import { registerGSAP } from "@/lib/animations/gsap";

export function CurrentlyExploring() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    if (marqueeRef.current) {
      gsap.to(marqueeRef.current, {
        xPercent: -50,
        ease: "none",
        duration: 35,
        repeat: -1,
      });
    }
  }, []);

  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#F3F2EE] py-24 text-[#111111] border-t border-[#D6D4CE] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12 mb-12">
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>07 // ACTIVE R&amp;D</span>
          <span>CURRENT RADAR</span>
        </div>
        <div className="pt-6">
          <h2 className="text-3xl sm:text-4xl font-light uppercase tracking-tight text-[#111111]">
            Currently Exploring
          </h2>
        </div>
      </div>

      {/* Infinite Horizontal Typography Ticker */}
      <div className="relative w-full border-y border-[#111111] bg-[#ECEAE4] py-6 select-none overflow-hidden">
        <div ref={marqueeRef} className="flex whitespace-nowrap will-change-transform">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex items-center gap-8 px-4">
              {explorations.map((exp) => (
                <div key={exp.title} className="flex items-center gap-8">
                  <span className="text-2xl sm:text-4xl md:text-5xl font-extralight tracking-tight uppercase text-[#111111]">
                    {exp.title}
                  </span>
                  <span className="font-mono text-xs text-[#8E8D88]">✦</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Exploration Items */}
      <div className="mx-auto max-w-7xl px-6 md:px-12 mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {explorations.map((exp) => (
          <div
            key={exp.title}
            className="border border-[#D6D4CE] bg-[#F3F2EE] p-5 transition-all duration-300 hover:border-[#111111]"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider mb-2">
              <span className="text-[#777777]">{exp.status}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#84CC16]" />
            </div>
            <h3 className="font-mono text-sm font-semibold text-[#111111] tracking-tight">
              {exp.title}
            </h3>
            <p className="mt-2 text-xs text-[#666666] font-light leading-relaxed">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
