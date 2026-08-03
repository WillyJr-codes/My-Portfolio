"use client";

import { motion } from "framer-motion";

import { useScrollProgress } from "@/hooks/useScrollProgress";

/** Thin accent bar fixed to the top of the viewport, filling as the user scrolls the page. */
export function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <motion.div
      style={{ scaleX: progress }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent"
    />
  );
}
