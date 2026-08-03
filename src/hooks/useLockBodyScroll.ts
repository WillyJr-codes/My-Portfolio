"use client";

import { useLayoutEffect } from "react";

/** Locks page scroll while `locked` is true — used by the mobile menu and command palette overlays. */
export function useLockBodyScroll(locked: boolean) {
  useLayoutEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
