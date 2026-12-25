"use client";

import { useEffect, type RefObject } from "react";

/**
 * When the screen moves on and the focused control disappears, focus lands on
 * <body> and keyboard or screen reader users lose their place. Move it to `ref`
 * instead, unless something new has already claimed it.
 */
export function useFocusFallback(ref: RefObject<HTMLElement | null>, step: unknown) {
  useEffect(() => {
    const active = document.activeElement;
    if (!active || active === document.body) ref.current?.focus({ preventScroll: true });
  }, [ref, step]);
}
