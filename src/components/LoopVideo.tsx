"use client";

import { useEffect, useRef } from "react";

/**
 * Real footage, muted, playing at real speed only while on screen.
 * Under reduced motion it stays on its poster frame.
 */
export function LoopVideo({ src, poster, label, width, height }: {
  src: string; poster: string; label: string; width: number; height: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload !== "auto") v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload="none"
      width={width}
      height={height}
      aria-label={label}
    />
  );
}
