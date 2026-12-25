"use client";

import { useEffect } from "react";

/** Let keyboard users answer with 1, 2, 3… Ignored while typing or when disabled. */
export function useNumberKeys(count: number, onPick: (index: number) => void, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target instanceof HTMLInputElement) return;
      const index = Number(e.key) - 1;
      if (Number.isInteger(index) && index >= 0 && index < count) onPick(index);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [count, onPick, enabled]);
}
