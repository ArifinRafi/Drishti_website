"use client";

import { useState } from "react";
import { Icon } from "./Icon";

type Status = "approved" | "blocked" | "unregistered";

/** Clearly labelled sample data. These are not real vehicles. */
const register: { plate: string; owner: string; status: Status }[] = [
  { plate: "DHAKA METRO-GA 19-0476", owner: "Staff car", status: "approved" },
  { plate: "DHAKA METRO-KHA 11-2381", owner: "Blocked", status: "blocked" },
  { plate: "DHAKA METRO-CHA 15-7720", owner: "Not in register", status: "unregistered" },
];

const modes = [
  { id: "block", label: "Block-list" },
  { id: "approved", label: "Approved only" },
] as const;

type Mode = (typeof modes)[number]["id"];

function verdict(mode: Mode, status: Status) {
  if (status === "blocked") return { alert: true, text: "Alert: blocked vehicle arrived" };
  if (status === "approved") return { alert: false, text: "Allowed: approved vehicle" };
  return mode === "approved"
    ? { alert: true, text: "Alert: vehicle is not approved" }
    : { alert: false, text: "No alert: not on the block list" };
}

export function AccessDemo() {
  const [mode, setMode] = useState<Mode>("block");
  const [pick, setPick] = useState(0);
  const v = verdict(mode, register[pick].status);

  return (
    <div className="access-demo">
      <div className="access-demo__bar">
        <span className="label">Try it · sample register</span>
        <div className="segmented" role="radiogroup" aria-label="Access control mode">
          {modes.map((m) => (
            <label key={m.id} className={mode === m.id ? "is-checked" : undefined}>
              <input type="radio" name="access-mode" value={m.id} checked={mode === m.id} onChange={() => setMode(m.id)} />
              <span>{m.label}</span>
            </label>
          ))}
        </div>
      </div>

      <fieldset className="access-demo__list">
        <legend className="visually-hidden">Choose the vehicle arriving at the gate</legend>
        {register.map((r, i) => (
          <label key={r.plate} className={`access-row${pick === i ? " is-checked" : ""}`}>
            <input type="radio" name="access-vehicle" checked={pick === i} onChange={() => setPick(i)} />
            <span className="access-row__plate">{r.plate}</span>
            <span className={`access-row__status access-row__status--${r.status}`}>
              {r.status === "approved" ? "Approved" : r.status === "blocked" ? "Blocked" : "Not registered"}
            </span>
          </label>
        ))}
      </fieldset>

      <p className={`access-demo__result${v.alert ? " is-alert" : ""}`} aria-live="polite">
        <Icon name={v.alert ? "alert" : "check"} />
        <span>
          <span className="visually-hidden">Arriving: {register[pick].plate}. </span>
          {v.text}
        </span>
      </p>
      <p className="access-demo__csv label">
        <Icon name="upload" /> CSV import <Icon name="download" /> CSV export
      </p>
    </div>
  );
}
