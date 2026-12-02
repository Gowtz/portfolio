import React from "react";
import { profile } from "@/content/profile";

export function ResumeSection() {
  return (
    <section
      data-theme="light"
      className="relative w-full bg-[#ECEAE4] px-6 py-24 md:px-12 text-[#111111] border-t border-[#D6D4CE]"
    >
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div className="space-y-2">
          <p className="font-mono text-xs text-[#777777] uppercase tracking-widest">
            DOCUMENTATION // CV
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light uppercase tracking-tight text-[#111111]">
            Want the formal version?
          </h2>
        </div>

        <div>
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative inline-flex items-center gap-4 px-8 py-4 bg-[#111111] text-[#F3F2EE] font-mono text-xs uppercase tracking-widest overflow-hidden transition-all duration-300 hover:bg-[#292929]"
          >
            <span className="relative z-10 font-medium">DOWNLOAD RESUME</span>
            <span className="relative z-10 transition-transform duration-300 group-hover:translate-x-1">
              ↓ [PDF]
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
