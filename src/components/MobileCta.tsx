"use client";

import { useEffect, useState } from "react";
import { CTA_LABEL } from "@/content/site";
import { Icon } from "./Icon";

/**
 * Phones only (CSS hides it above 520px). Appears once the hero has scrolled
 * away, and steps aside while the demo form or the footer is on screen.
 */
export function MobileCta() {
  const [pastHero, setPastHero] = useState(false);
  const [nearForm, setNearForm] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    const targets = [document.getElementById("demo"), document.querySelector("footer")].filter(Boolean) as Element[];
    const onScroll = () => setPastHero((hero?.getBoundingClientRect().bottom ?? 0) < 0);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) visible.add(e.target);
        else visible.delete(e.target);
      }
      setNearForm(visible.size > 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const show = pastHero && !nearForm;
  return (
    <div className={`mobile-cta${show ? " is-shown" : ""}`} aria-hidden={!show}>
      <a className="btn btn--primary" href="#demo" tabIndex={show ? 0 : -1}>
        <Icon name="calendar" />
        {CTA_LABEL}
      </a>
    </div>
  );
}
