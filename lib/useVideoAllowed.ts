"use client";

import { useSyncExternalStore } from "react";

type Conn = { connection?: { saveData?: boolean } };

const mqs = () => [window.matchMedia("(min-width: 768px)"), window.matchMedia("(prefers-reduced-motion: reduce)")] as const;

function subscribe(cb: () => void) {
  const list = mqs();
  list.forEach((m) => m.addEventListener("change", cb));
  return () => list.forEach((m) => m.removeEventListener("change", cb));
}

function snapshot() {
  const [wide, reduce] = mqs();
  return wide.matches && !reduce.matches && !(navigator as Navigator & Conn).connection?.saveData;
}

/** True only on wide screens, without reduced-motion or data-saver — so video never loads on mobile. */
export const useVideoAllowed = () => useSyncExternalStore(subscribe, snapshot, () => false);
