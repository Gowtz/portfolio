"use client";

import React, { useState } from "react";
import { profile } from "@/content/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section
      id="contact"
      data-theme="dark"
      className="relative w-full bg-[#111111] text-[#F3F2EE] px-6 py-32 md:px-12 border-t border-[#292929] selection:bg-[#F3F2EE] selection:text-[#111111]"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="flex items-center justify-between border-b border-[#292929] pb-4 font-mono text-xs text-[#777777] uppercase tracking-widest">
          <span>09 // INITIATE</span>
          <span>GET IN TOUCH</span>
        </div>

        {/* Dramatic Ending Headline */}
        <div className="py-20">
          <p className="font-mono text-xs md:text-sm text-[#8E8D88] tracking-widest uppercase mb-4">
            AVAILABLE FOR HIGH-IMPACT ROLES &amp; SELECT COLLABORATIONS
          </p>
          <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold uppercase tracking-tighter text-[#F3F2EE] leading-[0.9]">
            Let&apos;s Build <br />
            <span className="font-serif italic font-normal text-[#8E8D88]">Something.</span>
          </h2>
        </div>

        {/* Supporting text & contact channels */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-[#292929] pt-12 items-start">
          <div className="md:col-span-6 space-y-4">
            <p className="text-xl sm:text-2xl text-[#CCCCCC] font-light leading-relaxed max-w-md">
              Have an interesting idea, project or opportunity? Let&apos;s talk.
            </p>
            <p className="text-sm font-mono text-[#777777]">
              Whether discussing systems architectures, local LLMs, embedded hardware, or full-time
              software engineering opportunities.
            </p>
          </div>

          <div className="md:col-span-6 flex flex-col gap-6 font-mono text-sm">
            {/* Direct Email Action */}
            <div className="border border-[#292929] bg-[#161616] p-6 space-y-3">
              <span className="text-[10px] text-[#777777] uppercase tracking-wider">
                DIRECT INBOX
              </span>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-lg md:text-xl text-[#F3F2EE] hover:underline underline-offset-4 transition-all"
                >
                  {profile.email}
                </a>
                <button
                  onClick={copyEmail}
                  className="px-4 py-2 border border-[#444444] text-xs uppercase tracking-wider text-[#AAAAAA] hover:text-[#FFFFFF] hover:border-[#888888] transition-colors self-start sm:self-auto"
                >
                  {copied ? "COPIED ✓" : "COPY EMAIL"}
                </button>
              </div>
            </div>

            {/* Social channels */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#292929] p-4 text-center hover:bg-[#1A1A1A] hover:border-[#444444] transition-all"
              >
                <span className="text-xs text-[#777777] block mb-1">NETWORK</span>
                <span className="text-[#F3F2EE] font-medium">LinkedIn ↗</span>
              </a>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-[#292929] p-4 text-center hover:bg-[#1A1A1A] hover:border-[#444444] transition-all"
              >
                <span className="text-xs text-[#777777] block mb-1">REPOSITORIES</span>
                <span className="text-[#F3F2EE] font-medium">GitHub ↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
