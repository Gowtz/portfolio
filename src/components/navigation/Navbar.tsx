"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile } from "@/content/profile";
import { navigationItems } from "@/content/navigation";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [isDarkSection, setIsDarkSection] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isDetailPage = pathname.startsWith("/blog") || pathname.startsWith("/work");

  useEffect(() => {
    if (isDetailPage) return;

    const checkLuminance = () => {
      const sampleY = 40;
      const sampleX = window.innerWidth / 2;
      const el = document.elementFromPoint(sampleX, sampleY);
      if (!el) return;

      const darkParent = el.closest("[data-theme='dark']");
      setIsDarkSection(!!darkParent);
    };

    window.addEventListener("scroll", checkLuminance, { passive: true });
    // Defer initial check to animation frame to avoid synchronous effect setState
    const frameId = requestAnimationFrame(checkLuminance);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", checkLuminance);
    };
  }, [isDetailPage]);

  const effectiveIsDark = isDetailPage ? false : isDarkSection;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 w-full transition-colors duration-500 select-none",
          effectiveIsDark
            ? "text-[#F3F2EE] border-b border-[#292929]/80 bg-[#111111]/70 backdrop-blur-md"
            : "text-[#111111] border-b border-[#D6D4CE]/80 bg-[#F3F2EE]/70 backdrop-blur-md"
        )}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Logo / Monogram */}
          <Link
            href="/"
            className="group flex items-center gap-3 font-mono text-xs tracking-widest uppercase transition-opacity hover:opacity-70 focus:outline-none"
          >
            <span className="inline-block h-2 w-2 bg-current" />
            <span className="font-semibold text-sm tracking-tight">{profile.name}</span>
            <span className="hidden sm:inline-block text-[10px] opacity-50 tracking-wider">
              / {profile.role}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-mono text-xs tracking-wider">
            {navigationItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="relative py-1 transition-opacity hover:opacity-60 focus:outline-none after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-current after:transition-all hover:after:w-full"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <Link
              href="/#contact"
              className={cn(
                "hidden sm:inline-flex items-center px-4 py-1.5 font-mono text-xs tracking-wider border transition-all duration-300",
                effectiveIsDark
                  ? "border-[#444444] hover:bg-[#F3F2EE] hover:text-[#111111]"
                  : "border-[#111111] hover:bg-[#111111] hover:text-[#F3F2EE]"
              )}
            >
              LET&apos;S TALK
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden flex items-center gap-2 font-mono text-xs tracking-widest uppercase py-2 px-1 focus:outline-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              <span>{mobileMenuOpen ? "CLOSE" : "MENU"}</span>
              <span className="flex flex-col gap-1 w-4">
                <span
                  className={cn(
                    "block h-0.5 w-full bg-current transition-transform duration-300",
                    mobileMenuOpen && "translate-y-1.5 rotate-45"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-full bg-current transition-opacity duration-300",
                    mobileMenuOpen && "opacity-0"
                  )}
                />
                <span
                  className={cn(
                    "block h-0.5 w-full bg-current transition-transform duration-300",
                    mobileMenuOpen && "-translate-y-1.5 -rotate-45"
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-30 flex flex-col justify-between bg-[#111111] text-[#F3F2EE] p-8 pt-24 transition-all duration-500 lg:hidden",
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-4"
        )}
      >
        <div className="flex flex-col gap-6 font-mono text-sm tracking-widest pt-4">
          <p className="text-xs text-[#777777] uppercase tracking-wider pb-2 border-b border-[#292929]">
            INDEX // NAVIGATION
          </p>
          {navigationItems.map((item, idx) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-2 text-xl font-light hover:text-neutral-400 transition-colors border-b border-[#222222]"
            >
              <span>{item.label}</span>
              <span className="text-xs text-[#777777]">0{idx + 1}</span>
            </Link>
          ))}
        </div>

        <div className="border-t border-[#292929] pt-6 flex flex-col gap-3 font-mono text-xs text-[#8E8D88]">
          <div className="flex items-center justify-between">
            <span>LOCATION</span>
            <span className="text-[#F3F2EE]">{profile.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <span>STATUS</span>
            <span className="text-[#84CC16]">AVAILABLE</span>
          </div>
          <div className="flex gap-4 pt-2">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              GitHub
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-white"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
