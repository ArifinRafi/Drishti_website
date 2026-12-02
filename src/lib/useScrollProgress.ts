"use client";

import { useEffect, useRef, type RefObject } from "react";

export type ProgressMode = "pinned" | "through" | "exit";

/**
 * Publishes a section's scroll progress (0..1) as the CSS variable `--p` on the
 * element, and optionally hands it to a callback. Writes happen in one rAF per
 * scroll frame and never trigger a React render.
 *
 *  pinned:  0 when the section's top reaches the viewport top, 1 when its
 *           bottom reaches the viewport bottom (for sticky / pinned stages).
 *  through: 0 when the section's top enters at the bottom of the viewport,
 *           1 when its bottom leaves at the top.
 *  exit:    0 while the section's top sits at the viewport top, 1 once the
 *           section has scrolled fully out (for a first-screen hero).
 */
export function useScrollProgress<T extends HTMLElement>(
  ref: RefObject<T | null>,
  mode: ProgressMode = "pinned",
  onProgress?: (p: number) => void,
) {
  const cb = useRef(onProgress);
  useEffect(() => {
    cb.current = onProgress;
  });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let last = -1;

    const measure = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      let p: number;
      if (mode === "pinned") {
        const travel = Math.max(r.height - vh, 1);
        p = -r.top / travel;
      } else if (mode === "exit") {
        p = -r.top / Math.max(r.height, 1);
      } else {
        p = (vh - r.top) / (r.height + vh);
      }
      p = Math.min(1, Math.max(0, p));
      if (Math.abs(p - last) < 0.0005) return;
      last = p;
      el.style.setProperty("--p", p.toFixed(4));
      cb.current?.(p);
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [ref, mode]);
}

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Maps p from the window [a, b] to 0..1, clamped. */
export function range(p: number, a: number, b: number) {
  return Math.min(1, Math.max(0, (p - a) / (b - a)));
}
