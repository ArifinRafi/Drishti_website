"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CTA_LABEL, features, siteTypes } from "@/content/site";
import { Icon } from "./Icon";
import { SITE_TYPE_EVENT } from "./SiteUses";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "error"; message: string };

export function DemoForm() {
  const [state, setState] = useState<State>({ kind: "idle" });
  const formRef = useRef<HTMLFormElement>(null);

  // "Book a live demo for your garage" in the site-type section pre-fills the form.
  useEffect(() => {
    const onPick = (e: Event) => {
      const { siteType, interests } = (e as CustomEvent<{ siteType: string; interests: string[] }>).detail;
      const form = formRef.current;
      if (!form) return;
      const select = form.elements.namedItem("siteType") as HTMLSelectElement | null;
      if (select) select.value = siteType;
      form.querySelectorAll<HTMLInputElement>('input[name="interests"]').forEach((box) => {
        if (interests.includes(box.value)) box.checked = true;
      });
    };
    window.addEventListener(SITE_TYPE_EVENT, onPick);
    return () => window.removeEventListener(SITE_TYPE_EVENT, onPick);
  }, []);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const body = {
      name: data.get("name"),
      phone: data.get("phone"),
      email: data.get("email"),
      organisation: data.get("organisation"),
      siteType: data.get("siteType"),
      cameras: data.get("cameras"),
      interests: data.getAll("interests"),
      message: data.get("message"),
      website: data.get("website"), // honeypot
    };
    setState({ kind: "sending" });
    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const json = (await res.json().catch(() => ({}))) as { message?: string };
      if (res.ok) {
        setState({ kind: "sent" });
        form.reset();
      } else {
        setState({ kind: "error", message: json.message ?? "Something went wrong. Please try again." });
      }
    } catch {
      setState({ kind: "error", message: "We couldn't reach the server. Check your connection and try again." });
    }
  }

  if (state.kind === "sent") {
    return (
      <div className="demo-form demo-form--done" role="status">
        <span className="demo-form__check"><Icon name="check" /></span>
        <h3 className="h3">Request received</h3>
        <p className="body">Thank you. We&apos;ll contact you to arrange your live demo.</p>
      </div>
    );
  }

  return (
    <form ref={formRef} className="demo-form" method="post" action="/api/demo" onSubmit={onSubmit} noValidate={false}>
      <div className="field">
        <label className="field__label" htmlFor="d-name">Your name</label>
        <input className="input" id="d-name" name="name" required autoComplete="name" maxLength={120} />
      </div>
      <div className="field">
        <label className="field__label" htmlFor="d-phone">Phone</label>
        <input className="input" id="d-phone" name="phone" type="tel" required autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={30} />
      </div>
      <div className="field">
        <label className="field__label" htmlFor="d-email">Email <span className="field__opt">(optional)</span></label>
        <input className="input" id="d-email" name="email" type="email" autoComplete="email" maxLength={160} />
      </div>
      <div className="field">
        <label className="field__label" htmlFor="d-org">Organisation <span className="field__opt">(optional)</span></label>
        <input className="input" id="d-org" name="organisation" autoComplete="organization" maxLength={160} />
      </div>
      <div className="field">
        <label className="field__label" htmlFor="d-site">Site type</label>
        <select className="select" id="d-site" name="siteType" defaultValue="Garage">
          {siteTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>
      <div className="field">
        <label className="field__label" htmlFor="d-cams">IP cameras on site <span className="field__opt">(optional)</span></label>
        <input className="input" id="d-cams" name="cameras" type="number" min={1} max={500} inputMode="numeric" />
      </div>
      <fieldset className="field field--full demo-form__interests">
        <legend className="field__label">What do you want to watch for? <span className="field__opt">(optional)</span></legend>
        <div className="checks">
          {features.map((f) => (
            <label key={f.id} className="check">
              <input type="checkbox" name="interests" value={f.short} />
              <span>{f.short}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <div className="field field--full">
        <label className="field__label" htmlFor="d-msg">Anything else? <span className="field__opt">(optional)</span></label>
        <textarea className="textarea" id="d-msg" name="message" maxLength={2000} placeholder="Location, best time to call, questions" />
      </div>
      <div className="hp" aria-hidden="true">
        <label htmlFor="d-web">Leave this empty</label>
        <input id="d-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="field--full demo-form__submit">
        <button className="btn btn--primary" type="submit" disabled={state.kind === "sending"}>
          <Icon name="calendar" />
          {state.kind === "sending" ? "Sending…" : CTA_LABEL}
        </button>
        {state.kind === "error" && (
          <p className="demo-form__error" role="alert">
            <Icon name="alert" /> {state.message}
          </p>
        )}
      </div>
    </form>
  );
}
