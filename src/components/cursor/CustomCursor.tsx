"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";

function subscribePointer(callback: () => void) {
  const mql = window.matchMedia("(pointer: fine)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getPointerSnapshot() {
  return !window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getServerPointerSnapshot() {
  return true;
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);
  const isTouchDevice = useSyncExternalStore(subscribePointer, getPointerSnapshot, getServerPointerSnapshot);
  const [cursorState, setCursorState] = useState<"default" | "hover" | "view">("default");

  useEffect(() => {
    if (isTouchDevice) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: 0.2, ease: "power2.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.2, ease: "power2.out" });

    let isVisible = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!isVisible) {
        gsap.to(cursor, { opacity: 1, duration: 0.2 });
        isVisible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);

      // Check target element
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest("a, button, [role='button'], input, textarea, select, [data-cursor='link']");
      const viewTarget = target.closest("[data-cursor='view']");

      if (viewTarget) {
        setCursorState("view");
      } else if (interactive) {
        setCursorState("hover");
      } else {
        setCursorState("default");
      }
    };

    const onMouseLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.2 });
      isVisible = false;
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [isTouchDevice]);

  if (isTouchDevice) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 -translate-x-1/2 -translate-y-1/2 opacity-0 transition-transform duration-100 ease-out will-change-transform"
      style={{
        transform: "translate(-50%, -50%)",
      }}
    >
      <div
        className={`flex items-center justify-center rounded-full transition-all duration-300 ease-out ${
          cursorState === "view"
            ? "h-20 w-20 bg-white/95 text-black border border-black/20 shadow-2xl backdrop-blur-sm"
            : cursorState === "hover"
            ? "h-12 w-12 bg-white/20 border border-white/60 backdrop-invert"
            : "h-3.5 w-3.5 bg-current border border-white/40 shadow-sm"
        }`}
      >
        {cursorState === "view" && (
          <span
            ref={textRef}
            className="text-[10px] font-mono font-bold tracking-widest text-neutral-900 select-none animate-in fade-in zoom-in-75 duration-200"
          >
            VIEW
          </span>
        )}
      </div>
    </div>
  );
}
