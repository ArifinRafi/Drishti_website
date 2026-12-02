"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import { CTA_LABEL, film } from "@/content/site";
import { loadModelViewer } from "@/lib/modelViewer";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { openFilm } from "./Film";
import { Icon } from "./Icon";
import { Viewfinder } from "./Viewfinder";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "exit");

  useEffect(() => {
    loadModelViewer();
    // no auto-rotation for people who asked for less motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current?.querySelector("model-viewer")?.removeAttribute("auto-rotate");
    }
  }, []);

  // Pointer parallax on the far plane: fine pointers only, off under reduced motion.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
    const tick = () => {
      x += (tx - x) * 0.06;
      y += (ty - y) * 0.06;
      el.style.setProperty("--mx", x.toFixed(4));
      el.style.setProperty("--my", y.toFixed(4));
      raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const onMove = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!raf) raf = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="hero" id="top" ref={ref} aria-labelledby="hero-title">
      <div className="hero__far" aria-hidden="true">
        <img src="/media/gate.webp" alt="" width={1280} height={543} fetchPriority="high" />
      </div>
      <div className="hero__grid" aria-hidden="true" />

      <div className="wrap hero__inner">
        <div className="hero__copy">
          <p className="label hero__eyebrow">
            <span className="dot" aria-hidden="true" />
            <span className="hero__eyebrow-text">
              <span>Drishti 1.0</span>
              <span className="hero__eyebrow-sep" aria-hidden="true"> · </span>
              <span>A product of Roboway Technologies</span>
            </span>
          </p>
          <h1 className="display" id="hero-title">
            See every risk. <em>In real time.</em>
          </h1>
          <p className="lead">
            A smart CCTV analytics box that watches your existing IP cameras with on-device AI,
            around the clock.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#demo">
              <Icon name="calendar" />
              {CTA_LABEL}
            </a>
            <button type="button" className="btn btn--secondary hero__film" onClick={openFilm}>
              <span className="hero__film-play" aria-hidden="true">
                <svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5-11-6.5Z" fill="currentColor" /></svg>
              </span>
              Watch the film
              <span className="hero__film-len">{film.duration}</span>
            </button>
          </div>
        </div>

        <div className="hero__stage">
          <Viewfinder />
          <model-viewer
            src="/model/drishti-box.glb"
            poster="/media/box-poster.webp"
            alt="The Drishti 1.0 box: a black ribbed enclosure with a clear acrylic lid and the AI computer board inside"
            loading="eager"
            camera-orbit="-38deg 66deg 100%"
            field-of-view="26deg"
            min-camera-orbit="auto 35deg auto"
            max-camera-orbit="auto 85deg auto"
            camera-controls=""
            disable-zoom=""
            disable-pan=""
            touch-action="pan-y"
            interaction-prompt="none"
            auto-rotate=""
            auto-rotate-delay="0"
            rotation-per-second="10deg"
            environment-image="neutral"
            exposure="1.25"
            shadow-intensity="1.1"
            shadow-softness="0.9"
            tone-mapping="neutral"
          />
          <p className="hud hud--tl label">
            <span className="dot dot--live" aria-hidden="true" />
            On-device AI · no cloud
          </p>
          <p className="hud hud--br label">
            <b>7–10</b>&nbsp;AI checks / sec / camera
          </p>
        </div>
      </div>
    </section>
  );
}
