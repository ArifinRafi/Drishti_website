"use client";

import type { KeyboardEvent } from "react";

/** Arrow / Home / End keys for a horizontal or vertical tab list (WAI-ARIA tabs pattern). */
export function tabKeyHandler(ids: string[], active: string, select: (id: string) => void, prefix: string) {
  return (e: KeyboardEvent) => {
    const i = ids.indexOf(active);
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (i + 1) % ids.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (i - 1 + ids.length) % ids.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = ids.length - 1;
    if (next < 0) return;
    e.preventDefault();
    select(ids[next]);
    document.getElementById(`${prefix}-tab-${ids[next]}`)?.focus();
  };
}
