"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { registerGSAP } from "@/lib/animations/gsap";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const { gsap } = registerGSAP();
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Metadata fade in
      tl.fromTo(
        ".hero-meta",
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.08 }
      );

      // Large typography clip-path reveal
      tl.fromTo(
        ".hero-title-line",
        { y: "115%", rotateX: -15, opacity: 0 },
        { y: "0%", rotateX: 0, opacity: 1, duration: 1.1, stagger: 0.12, ease: "power4.out" },
        "-=0.5"
      );

      // Sub-elements fade & slide
      tl.fromTo(
        ".hero-fade",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
        "-=0.6"
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      data-theme="light"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#F3F2EE] px-6 pt-24 pb-12 text-[#111111] md:px-12"
    >
      {/* 
        FUTURE 3D MODEL SLOT:
        This container is positioned and z-indexed so that React Three Fiber / Three.js
        rendering /models/gowtham.glb can be dropped in here without altering layout.
      */}
      <div
        id="hero-3d-mount"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-30"
      >
        {/* Subtle geometric coordinate grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="absolute top-1/4 right-1/4 h-96 w-96 rounded-full bg-gradient-to-br from-neutral-300/30 to-transparent blur-3xl" />
      </div>

      {/* Main Dramatic Headline */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl py-12">
        <div className="mb-4 overflow-hidden">
          <p className="hero-meta font-mono text-xs md:text-sm tracking-widest text-[#777777] uppercase">
            SOFTWARE &amp; AI ENGINEER &amp; BUILDER
          </p>
        </div>

        <div className="space-y-1 md:space-y-2">
          <div className="overflow-hidden">
            <h1 className="hero-title-line text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold tracking-tighter uppercase text-[#111111] leading-[0.9]">
              Gowtham V
            </h1>
          </div>
          <div className="overflow-hidden">
            <h2 className="hero-title-line text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-[#444444] leading-[0.95]">
              Building Web, Mobile,
            </h2>
          </div>
          <div className="overflow-hidden">
            <h2 className="hero-title-line text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif italic text-[#111111] leading-[0.95]">
              AI &amp; Hardware Projects.
            </h2>
          </div>
        </div>

        {/* Supporting description & Concept -> Deployment pipeline */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-end border-t border-[#D6D4CE] pt-8">
          <div className="hero-fade md:col-span-6">
            <p className="text-base md:text-lg text-[#555555] font-light leading-relaxed max-w-xl">
              {profile.shortBio}
            </p>
          </div>

          <div className="hero-fade md:col-span-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="#work"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-[#111111] text-[#F3F2EE] font-mono text-xs tracking-wider uppercase transition-all duration-300 hover:bg-[#292929]"
              >
                <span>VIEW WORK</span>
                <span className="transition-transform group-hover:translate-x-1">↓</span>
              </Link>
              <Link
                href="#about"
                className="inline-flex items-center gap-2 px-6 py-3 border border-[#111111] text-[#111111] font-mono text-xs tracking-wider uppercase transition-all duration-300 hover:bg-[#111111] hover:text-[#F3F2EE]"
              >
                <span>ABOUT ME</span>
              </Link>
            </div>

            {/* Pipeline badge */}
            <div className="font-mono text-[10px] text-[#777777] uppercase tracking-wider text-left sm:text-right">
              <div>CONCEPT → DEV → DEPLOY</div>
              <div className="text-[#999999] text-[9px] mt-0.5">FULL-STACK SYSTEMS</div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Social & Scroll Indicator */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between border-t border-[#D6D4CE] pt-4 font-mono text-xs uppercase tracking-wider text-[#777777]">
        <div className="hero-fade flex items-center gap-6">
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] transition-colors"
          >
            GitHub ↗
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] transition-colors"
          >
            LinkedIn ↗
          </a>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#111111] transition-colors"
          >
            Resume ↗
          </a>
        </div>

        <div className="hero-fade hidden sm:flex items-center gap-2">
          <span>SCROLL TO EXPLORE</span>
          <span className="inline-block animate-bounce text-sm">↓</span>
        </div>
      </div>
    </section>
  );
}
