"use client";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { dashboardViews, modules } from "@/content/site";
import { tabKeyHandler } from "@/lib/tabs";
import { Icon } from "./Icon";

const ids = dashboardViews.map((v) => v.id);

export function Dashboard() {
  const [active, setActive] = useState(ids[0]);
  const current = dashboardViews.find((v) => v.id === active) ?? dashboardViews[0];

  return (
    <section className="dashboard section" id="dashboard" aria-labelledby="dashboard-title">
      <div className="wrap">
        <header className="dashboard__head" data-reveal>
          <h2 className="display display--lg" id="dashboard-title">
            One dashboard. <em>Any browser.</em>
          </h2>
          <p className="lead">
            The monitoring dashboard runs on the box&apos;s own secure HTTPS address and works in any
            browser, including on phones.
          </p>
        </header>

        <div className="dashboard__shot" data-reveal>
          <div className="dash-tabs" role="tablist" aria-label="Dashboard views" onKeyDown={tabKeyHandler(ids, active, setActive, "dash")}>
            {dashboardViews.map((v) => (
              <button
                key={v.id}
                id={`dash-tab-${v.id}`}
                type="button"
                role="tab"
                aria-selected={active === v.id}
                aria-controls="dash-panel"
                tabIndex={active === v.id ? 0 : -1}
                className={active === v.id ? "is-active" : undefined}
                onClick={() => setActive(v.id)}
              >
                {v.tab}
              </button>
            ))}
          </div>

          <div className="browser" id="dash-panel" role="tabpanel" aria-labelledby={`dash-tab-${active}`}>
            <div className="browser__bar" aria-hidden="true">
              <span /><span /><span />
              <p className="browser__url">
                <Icon name="shield" width={13} height={13} />
                Your box&apos;s own secure HTTPS address
              </p>
            </div>
            <div className="browser__view">
              {dashboardViews.map((v) => (
                <img
                  key={v.id}
                  src={v.img}
                  width={1920}
                  height={762}
                  loading="lazy"
                  alt={v.alt}
                  aria-hidden={active !== v.id}
                  className={active === v.id ? "is-active" : undefined}
                />
              ))}
            </div>
          </div>

          <div className="dash-note" aria-live="polite">
            <div>
              <h3 className="h3">{current.title}</h3>
              <p className="body">{current.text}</p>
            </div>
            <p className="dash-note__kpi label">KPI cards: entries · exits · vehicles inside · alerts · peak crowd</p>
          </div>
        </div>

        <dl className="modules" data-reveal>
          {modules.map((m) => (
            <div key={m.name}>
              <dt>
                <Icon name="layout" />
                {m.name}
              </dt>
              <dd>{m.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
