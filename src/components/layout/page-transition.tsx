"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

/** One-time fade+rise on initial page load. Scroll-triggered reveals per section are handled by `Reveal`. */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.3, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
