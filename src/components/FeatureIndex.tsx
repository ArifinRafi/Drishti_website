"use client";

import { useEffect, useState } from "react";
import { features } from "@/content/site";

/** Sticky list of the eight features. Highlights the one in view; links jump to each. */
export function FeatureIndex() {
  const [active, setActive] = useState(features[0].id);

  useEffect(() => {
    const els = features
      .map((f) => document.getElementById(`f-${f.id}`))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id.slice(2));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // keep the active chip visible in the horizontal list on small screens
  useEffect(() => {
    const a = document.querySelector<HTMLElement>(`.features__index a[data-id="${active}"]`);
    const list = a?.closest<HTMLElement>(".features__index");
    if (a && list && list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: a.offsetLeft - 24, behavior: "smooth" });
    }
  }, [active]);

  return (
    <nav className="features__index" aria-label="AI detection features">
      <ol role="list">
        {features.map((f, i) => (
          <li key={f.id}>
            <a
              href={`#f-${f.id}`}
              data-id={f.id}
              className={active === f.id ? "is-active" : undefined}
              aria-current={active === f.id ? "true" : undefined}
            >
              <span>{String(i + 1).padStart(2, "0")}</span>
              {f.short}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
