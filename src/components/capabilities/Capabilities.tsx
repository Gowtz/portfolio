"use client";

import React, { useState } from "react";
import { capabilities } from "@/content/capabilities";
import { cn } from "@/lib/utils";

export function Capabilities() {
  const [activeId, setActiveId] = useState<string>(capabilities[0].id);

  return (
    <section
      id="capabilities"
      data-theme="light"
      className="relative w-full bg-[#F3F2EE] px-6 py-28 md:px-12 text-[#111111] border-t border-[#D6D4CE]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>03 // CAPABILITIES &amp; STACK</span>
          <span>DISCIPLINES</span>
        </div>

        <div className="py-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight text-[#111111]">
            Technical Competencies
          </h2>
          <p className="mt-3 text-sm font-mono text-[#777777] max-w-xl">
            Proficiencies across software engineering, systems design, mobile frameworks, local
            intelligence, and physical hardware.
          </p>
        </div>

        {/* Numbered Rows with thin horizontal rules and hover interactions */}
        <div className="border-t border-[#111111]">
          {capabilities.map((cap) => {
            const isActive = activeId === cap.id;
            return (
              <div
                key={cap.id}
                onMouseEnter={() => setActiveId(cap.id)}
                className={cn(
                  "group relative border-b border-[#D6D4CE] transition-all duration-300 cursor-pointer py-8 px-2 md:px-6",
                  isActive ? "bg-[#ECEAE4]" : "hover:bg-[#EFECE5]"
                )}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
                  {/* Number & Category */}
                  <div className="md:col-span-3 font-mono text-xs text-[#777777] flex items-center gap-4">
                    <span className="font-semibold text-sm text-[#111111]">{cap.number}</span>
                    <span className="tracking-widest uppercase">/ {cap.category}</span>
                  </div>

                  {/* Title & Description */}
                  <div className="md:col-span-5 space-y-2">
                    <h3 className="text-xl sm:text-2xl font-normal text-[#111111] group-hover:translate-x-1 transition-transform duration-300">
                      {cap.title}
                    </h3>
                    <p className="text-sm text-[#666666] font-light leading-relaxed">
                      {cap.description}
                    </p>
                  </div>

                  {/* Skills Typography */}
                  <div className="md:col-span-4 font-mono text-xs pt-1 md:pt-0">
                    <p className="text-[10px] text-[#8E8D88] uppercase tracking-wider mb-2">
                      CORE TECHNOLOGIES
                    </p>
                    <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-[#222222]">
                      {cap.skills.map((skill, idx) => (
                        <span
                          key={skill}
                          className="inline-flex items-center text-[#111111] font-medium"
                        >
                          {skill}
                          {idx < cap.skills.length - 1 && (
                            <span className="text-[#999999] ml-3 select-none">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
