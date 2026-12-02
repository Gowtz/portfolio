"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";

interface TechItem {
  number: string;
  name: string;
  category: string;
  description: string;
  relatedProject: string;
}

const technologies: TechItem[] = [
  {
    number: "01",
    name: "TypeScript",
    category: "Languages & Runtimes",
    description: "Strict compile-time type safety, complex generic utilities, and enterprise scale.",
    relatedProject: "URL Shortener & WebForm",
  },
  {
    number: "02",
    name: "React / Next.js",
    category: "Web Frameworks",
    description: "App router architecture, server components, streaming SSR, and edge hydration.",
    relatedProject: "WebForm & Portfolio",
  },
  {
    number: "03",
    name: "Flutter / Dart",
    category: "Mobile Architecture",
    description: "High frame-rate 120Hz native mobile interfaces, reactive state, and platform channels.",
    relatedProject: "Mobile Core",
  },
  {
    number: "04",
    name: "Node.js",
    category: "Backend Systems",
    description: "Event-driven microservices, TCP stream parsing, and non-blocking I/O handling.",
    relatedProject: "WebForm & Redis Server",
  },
  {
    number: "05",
    name: "Python",
    category: "AI & Scripting",
    description: "FastAPI endpoints, asynchronous LLM pipelines, and data orchestration.",
    relatedProject: "AI Experiments",
  },
  {
    number: "06",
    name: "PostgreSQL",
    category: "Relational Persistence",
    description: "ACID transactions, relational schema design, JSONB indexing, and connection pools.",
    relatedProject: "WebForm Database",
  },
  {
    number: "07",
    name: "Redis",
    category: "In-Memory Systems",
    description: "Sub-millisecond key-value caching, sliding-window rate limiting, and pub/sub queues.",
    relatedProject: "Redis From Scratch & URL Shortener",
  },
  {
    number: "08",
    name: "Docker",
    category: "Containerization",
    description: "Multi-stage reproducible container builds, Docker Compose, and environment isolation.",
    relatedProject: "Backend Deployments",
  },
  {
    number: "09",
    name: "AWS",
    category: "Cloud Infrastructure",
    description: "EC2 instances, S3 storage buckets, and IAM policy orchestration.",
    relatedProject: "Infrastructure Pipeline",
  },
  {
    number: "10",
    name: "AI / LLMs",
    category: "Local Intelligence",
    description: "Ollama inference runtime, quantized weights, agent tool-calling, and prompt architectures.",
    relatedProject: "Local Agent Loop",
  },
  {
    number: "11",
    name: "RP2040",
    category: "Microcontrollers",
    description: "Dual-core ARM Cortex-M0+ physical computing, programmable I/O (PIO), and USB HID.",
    relatedProject: "CRKBD Custom Keyboard",
  },
  {
    number: "12",
    name: "QMK",
    category: "Firmware Engineering",
    description: "Custom C keyboard firmware, layer tap-dance macros, OLED telemetry, and matrix scanning.",
    relatedProject: "CRKBD Firmware",
  },
];

export function TechnologyGrid() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#F3F2EE] px-6 py-28 md:px-12 text-[#111111] border-t border-[#D6D4CE]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#D6D4CE] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>05 // STACK MATRIX</span>
          <span>TECHNOLOGIES (12)</span>
        </div>

        <div className="py-12 flex flex-col md:flex-row md:items-baseline justify-between gap-4">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-light uppercase tracking-tight text-[#111111]">
            Core Technologies
          </h2>
          <p className="font-mono text-xs text-[#777777] max-w-md">
            Hover over any technical discipline to inspect real-world implementation contexts.
          </p>
        </div>

        {/* Typographic Matrix */}
        <div className="border-t border-[#111111] divide-y divide-[#D6D4CE]">
          {technologies.map((tech, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={tech.number}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={cn(
                  "group relative transition-all duration-300 py-6 px-2 md:px-6 cursor-pointer",
                  isHovered ? "bg-[#ECEAE4]" : "hover:bg-[#EFECE5]"
                )}
              >
                <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                  {/* Number & Name */}
                  <div className="md:col-span-5 flex items-baseline gap-6">
                    <span className="font-mono text-xs text-[#777777] font-semibold">
                      {tech.number}
                    </span>
                    <span className="text-xl sm:text-2xl font-light text-[#111111] tracking-tight group-hover:translate-x-2 transition-transform duration-300">
                      {tech.name}
                    </span>
                  </div>

                  {/* Category */}
                  <div className="md:col-span-3 font-mono text-xs text-[#777777] uppercase tracking-wider">
                    {tech.category}
                  </div>

                  {/* Dynamic description / Related Project */}
                  <div className="md:col-span-4 font-mono text-xs">
                    <p className="text-[#555555] font-light leading-relaxed">
                      {tech.description}
                    </p>
                    <p className="text-[10px] text-[#888888] uppercase tracking-wider mt-1">
                      Context: {tech.relatedProject}
                    </p>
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
