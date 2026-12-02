"use client";

import { useRef } from "react";
import { steps } from "@/content/site";
import { useScrollProgress } from "@/lib/useScrollProgress";
import { Icon, type IconName } from "./Icon";

const icons: Record<string, IconName> = { connect: "cam", detect: "scan", act: "bell" };

/** The line between the three steps draws itself as the section scrolls through. */
export function HowItWorks() {
  const ref = useRef<HTMLElement>(null);
  useScrollProgress(ref, "through");

  return (
    <section className="how section on-light" id="how" ref={ref} aria-labelledby="how-title">
      <div className="wrap">
        <header className="how__head" data-reveal>
          <h2 className="display display--lg" id="how-title">
            Plug it in. <em>It starts watching.</em>
          </h2>
          <p className="lead">
            Drishti joins the cameras you already have. All processing happens inside the box: no
            cloud is needed, and video never leaves the site.
          </p>
        </header>

        <ol className="how__steps" role="list">
          <svg className="how__line" viewBox="0 0 1000 10" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 5 H1000" pathLength={1} />
          </svg>
          {steps.map((s, i) => (
            <li className={`how__step how__step--${i + 1}`} key={s.id}>
              <span className="how__icon">
                <Icon name={icons[s.id]} />
              </span>
              <span className="label how__num">Step {i + 1}</span>
              <h3 className="how__name">{s.name}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
