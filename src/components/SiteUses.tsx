"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { features, siteUses } from "@/content/site";
import { tabKeyHandler } from "@/lib/tabs";
import { Icon } from "./Icon";

const ids = siteUses.map((u) => u.id);

/** Tells the demo form which site type and features to pre-select. */
export const SITE_TYPE_EVENT = "drishti:site-type";

export function SiteUses() {
  const [active, setActive] = useState(ids[0]);
  const use = siteUses.find((u) => u.id === active) ?? siteUses[0];

  return (
    <section className="uses section on-light" id="uses" aria-labelledby="uses-title">
      <div className="wrap">
        <header className="uses__head" data-reveal>
          <h2 className="display display--lg" id="uses-title">
            Made for the places <em>you need to watch.</em>
          </h2>
          <p className="lead">Garages, parking areas, gates and buildings. Pick yours to see what Drishti watches there.</p>
        </header>

        <div className="uses__layout" data-reveal>
          <div className="uses__tabs" role="tablist" aria-label="Site types" aria-orientation="vertical"
            onKeyDown={tabKeyHandler(ids, active, setActive, "use")}>
            {siteUses.map((u) => (
              <button
                key={u.id}
                id={`use-tab-${u.id}`}
                type="button"
                role="tab"
                aria-selected={active === u.id}
                aria-controls="use-panel"
                tabIndex={active === u.id ? 0 : -1}
                className={active === u.id ? "is-active" : undefined}
                onClick={() => setActive(u.id)}
              >
                {u.label}
                <Icon name="arrow" />
              </button>
            ))}
          </div>

          <div className="uses__panel" id="use-panel" role="tabpanel" aria-labelledby={`use-tab-${active}`}>
            <figure className="uses__media">
              {siteUses.map((u) => (
                <img key={u.id} src={u.img} width={u.w} height={u.h} alt={u.alt} loading="lazy" style={{ objectPosition: u.focus }}
                  aria-hidden={active !== u.id} className={active === u.id ? "is-active" : undefined} />
              ))}
            </figure>
            <div className="uses__body">
              <p className="uses__text">{use.text}</p>
              <ul className="uses__features" role="list" aria-label={`What Drishti watches at ${use.label.toLowerCase()}`}>
                {use.features.map((id) => {
                  const f = features.find((x) => x.id === id);
                  return f ? (
                    <li key={id}><a className="tag" href={`#f-${id}`}>{f.short}</a></li>
                  ) : null;
                })}
              </ul>
              <a
                className="link-arrow"
                href="#demo"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent(SITE_TYPE_EVENT, {
                      detail: {
                        siteType: use.siteType,
                        interests: use.features.map((id) => features.find((x) => x.id === id)?.short).filter(Boolean),
                      },
                    }),
                  )
                }
              >
                Book a live demo for your {use.label.toLowerCase().replace(/s$/, "")}
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
