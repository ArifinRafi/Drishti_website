"use client";

import { useState } from "react";

const modes = [
  { id: "en", label: "English" },
  { id: "bn", label: "বাংলা" },
  { id: "both", label: "Both" },
] as const;

/** The plate from the product description, shown in each output format. */
export function PlateDemo() {
  const [mode, setMode] = useState<(typeof modes)[number]["id"]>("en");
  return (
    <div className="plate-demo">
      <div className="plate-demo__top">
        <div className="plate" role="img" aria-label="Number plate: Dhaka Metro-Ga 19-0476">
          <span className="plate__top">ঢাকা মেট্রো-গ</span>
          <span className="plate__num">১৯-০৪৭৬</span>
        </div>
        <svg className="plate-demo__arrow" viewBox="0 0 48 12" aria-hidden="true"><path d="M0 6h44M38 1l6 5-6 5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
        <div className="plate-out" aria-live="polite">
          <span className="label">Plate read</span>
          {mode !== "bn" && <span className="plate-out__en">DHAKA METRO-GA 19-0476</span>}
          {mode !== "en" && <span className="plate-out__bn bn">ঢাকা মেট্রো-গ ১৯-০৪৭৬</span>}
        </div>
      </div>
      <div className="segmented" role="radiogroup" aria-label="Plate output format">
        {modes.map((m) => (
          <label key={m.id} className={mode === m.id ? "is-checked" : undefined}>
            <input
              type="radio"
              name="plate-mode"
              value={m.id}
              checked={mode === m.id}
              onChange={() => setMode(m.id)}
            />
            <span className={m.id === "bn" ? "bn" : undefined}>{m.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
