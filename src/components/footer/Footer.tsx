import React from "react";
import Link from "next/link";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer
      data-theme="dark"
      className="w-full bg-[#111111] text-[#F3F2EE] border-t border-[#292929] px-6 py-16 md:px-12 selection:bg-[#F3F2EE] selection:text-[#111111]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#222222]">
          {/* Col 1 */}
          <div className="md:col-span-6 space-y-4">
            <h3 className="font-mono text-xl md:text-2xl font-bold tracking-tight uppercase">
              {profile.name}
            </h3>
            <p className="font-mono text-xs text-[#8E8D88] tracking-widest uppercase">
              Software &amp; AI Engineer · Builder · Maker
            </p>
            <p className="text-sm text-[#777777] max-w-md font-light leading-relaxed pt-2">
              Engineering full-stack web applications, resilient backend architectures, mobile
              experiences, and embedded hardware from concept through production.
            </p>
          </div>

          {/* Col 2 */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <p className="text-[#555555] uppercase tracking-wider">NAVIGATION</p>
            <ul className="space-y-2 text-[#8E8D88]">
              <li>
                <Link href="/#work" className="hover:text-white transition-colors">
                  01 — Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  02 — Engineering Ethos
                </Link>
              </li>
              <li>
                <Link href="/#capabilities" className="hover:text-white transition-colors">
                  03 — Capabilities
                </Link>
              </li>
              <li>
                <Link href="/#beyond-code" className="hover:text-white transition-colors">
                  04 — Beyond Code
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  05 — Technical Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="md:col-span-3 space-y-3 font-mono text-xs">
            <p className="text-[#555555] uppercase tracking-wider">CONNECT</p>
            <ul className="space-y-2 text-[#8E8D88]">
              <li>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>GitHub</span>
                  <span className="text-[10px] text-[#555555]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>LinkedIn</span>
                  <span className="text-[10px] text-[#555555]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Email</span>
                  <span className="text-[10px] text-[#555555]">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <span>Resume (PDF)</span>
                  <span className="text-[10px] text-[#555555]">↗</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#555555]">
          <div>
            © 2026 {profile.name}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span>Built with Next.js · GSAP · TypeScript · Tailwind CSS</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
