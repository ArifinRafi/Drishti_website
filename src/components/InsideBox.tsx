"use client";

import { useEffect, useRef, useState } from "react";
import { hardware } from "@/content/site";
import { loadModelViewer, type ModelViewerElement } from "@/lib/modelViewer";
import { range, useScrollProgress } from "@/lib/useScrollProgress";
import { Viewfinder } from "./Viewfinder";

/** Hotspots in model space (metres). `rides` = which animated part carries it. */
const spots = [
  { name: "lid", base: [0.03, 0.054, -0.02], rides: "lid", label: "Clear acrylic lid", at: 0.22 },
  { name: "jetson", base: [-0.002, 0.041, -0.01], rides: "board", label: "AI module · 8 GB RAM", at: 0.5 },
  { name: "ports", base: [-0.01, 0.02, 0.051], rides: "board", label: "Gigabit Ethernet", at: 0.7 },
] as const;

const LID_LIFT = 0.07; // must match scripts/add-open-animation.py
const BOARD_LIFT = 0.032;

/** Which hardware row is lit at a given progress. */
const specAt = [0.46, 0.51, 0.56, 0.61, 0.66, 0.71, 0.76, 0.81, 0.86];

/**
 * The peak. Pinned for the longest stretch on the page: as you scroll the box
 * turns, the lid lifts, the AI board rises out, and each part is labelled.
 */
export function InsideBox() {
  const ref = useRef<HTMLElement>(null);
  const mv = useRef<ModelViewerElement | null>(null);
  const [ready, setReady] = useState(false);
  const [step, setStep] = useState(0); // progress in 1% steps, drives labels
  const progress = useRef(0);

  const apply = (p: number) => {
    progress.current = p;
    const m = mv.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = reduced ? 1 : p;
    // timeline: 0.10-0.42 lid lifts, 0.42-0.62 board rises
    const lid = range(q, 0.1, 0.42);
    const board = range(q, 0.42, 0.62);
    const t = lid < 1 ? lid * 0.5 : 0.5 + board * 0.5;
    const turn = range(q, 0, 0.9);
    setStep(Math.round(q * 100));
    ref.current?.style.setProperty("--lid", lid.toFixed(3));
    if (!m || !m.loaded) return;
    m.currentTime = Math.min(t, 0.999); // 1.0 would wrap back to the start
    const theta = -40 + turn * 70; // -40deg -> 30deg
    const phi = 70 - turn * 16; // look down into the box as it opens
    const dist = 100 + range(q, 0.1, 0.6) * 14; // pull back as the parts separate
    m.cameraOrbit = `${theta}deg ${phi}deg ${dist}%`;
    m.jumpCameraToGoal();
    for (const s of spots) {
      const lift = s.rides === "lid" ? lid * LID_LIFT : board * BOARD_LIFT;
      m.updateHotspot({ name: `hotspot-${s.name}`, position: `${s.base[0]}m ${s.base[1] + lift}m ${s.base[2]}m` });
    }
  };

  useScrollProgress(ref, "pinned", apply);

  useEffect(() => {
    let cancelled = false;
    loadModelViewer().then(() => {
      const m = mv.current;
      if (!m || cancelled) return;
      const onLoad = () => {
        // An action only exists once the animation has played; start it, then hold it.
        m.animationName = "open";
        m.play({ repetitions: 1 });
        m.pause();
        setReady(true);
        apply(progress.current);
      };
      if (m.loaded) onLoad();
      else m.addEventListener("load", onLoad, { once: true });
    });
    return () => {
      cancelled = true;
    };
    // apply is stable enough: it only reads refs
     
  }, []);

  return (
    <section className={`inside${ready ? " is-ready" : ""}`} id="inside" ref={ref} aria-labelledby="inside-title">
      <div className="inside__stage">
        <div className="wrap inside__layout">
          <div className="inside__copy">
            <p className="label inside__kicker">Inside the box</p>
            <h2 className="display display--lg" id="inside-title">
              Everything happens <em>right here.</em>
            </h2>
            <p className="lead">No cloud is needed, and video never leaves the site.</p>
            <dl className="specs">
              {hardware.map((h, i) => (
                <div key={h.id} className={step / 100 >= specAt[i] ? "is-lit" : undefined}>
                  <dt>{h.term}</dt>
                  <dd>{h.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="inside__model">
            <Viewfinder />
            <model-viewer
              ref={mv}
              src="/model/drishti-box.glb"
              poster="/media/box-open-poster.webp"
              alt="The Drishti box opening: the acrylic lid lifts and the AI computer board rises out of the enclosure"
              loading="eager"
              animation-name="open"
              camera-orbit="-40deg 70deg 100%"
              camera-target="0m 0.045m 0m"
              field-of-view="26deg"
              interaction-prompt="none"
              environment-image="neutral"
              exposure="1.25"
              shadow-intensity="1.1"
              shadow-softness="0.9"
              tone-mapping="neutral"
              interpolation-decay="60"
            >
              {spots.map((s) => (
                <div
                  key={s.name}
                  className={`hotspot hotspot--${s.name}${step / 100 >= s.at ? " is-on" : ""}`}
                  slot={`hotspot-${s.name}`}
                  data-position={`${s.base[0]}m ${s.base[1]}m ${s.base[2]}m`}
                  data-normal="0m 1m 0m"
                  data-visibility-attribute="visible"
                >
                  <span className="hotspot__dot" />
                  <span className="hotspot__text">{s.label}</span>
                </div>
              ))}
            </model-viewer>
          </div>
        </div>
      </div>
    </section>
  );
}
