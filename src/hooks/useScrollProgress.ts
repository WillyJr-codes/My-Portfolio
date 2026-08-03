"use client";

import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useState } from "react";

/** Returns a smoothed 0–1 scroll progress value and a plain boolean for "has the user scrolled past N px". */
export function useScrollProgress(scrolledThreshold = 8) {
  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 300,
    damping: 40,
    mass: 0.2,
  });
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > scrolledThreshold);
  });

  return { progress: smoothProgress, isScrolled };
}
