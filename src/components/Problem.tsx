"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";
import { useScrollProgress } from "@/lib/useScrollProgress";

const tiles = [
  { src: "/media/fire-poster.webp", cam: "CAM 1", place: "Basement" },
  { src: "/media/vehicles-poster.webp", cam: "CAM 2", place: "Main gate" },
  { src: "/media/crowd-limit.webp", cam: "CAM 3", place: "Entrance" },
  { src: "/media/faces-poster.webp", cam: "CAM 4", place: "Gate, inside" },
];

/**
 * Pinned. The camera wall starts dim and grey while the copy names the problem,
 * then every tile comes alive as the last line lands: Drishti is watching.
 */
export function Problem() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "pinned");

  return (
    <section className="problem" ref={ref} aria-labelledby="problem-title">
      <div className="problem__stage">
        <div className="problem__wall" aria-hidden="true">
          {tiles.map((t) => (
            <figure className="problem__tile" key={t.cam}>
              <img src={t.src} alt="" width={1280} height={542} loading="lazy" />
              <figcaption className="label">
                <span>{t.cam}</span>
                <span>{t.place}</span>
              </figcaption>
              <span className="problem__ai label">
                <span className="dot" />
                AI on
              </span>
            </figure>
          ))}
        </div>

        <div className="problem__copy">
          <h2 className="visually-hidden" id="problem-title">
            Your cameras record. Drishti watches.
          </h2>
          <p className="problem__line problem__line--1 display display--md">
            Your cameras already see everything.
          </p>
          <p className="problem__line problem__line--2 display display--md">
            But footage often gets checked only after something has gone wrong.
          </p>
          <p className="problem__line problem__line--3 display display--md">
            Drishti watches every camera, <em>around the clock.</em>
          </p>
        </div>
      </div>
    </section>
  );
}
