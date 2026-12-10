"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface HeroPortraitProps {
  src: string;
  alt: string;
  /** Tailwind size classes, e.g. "h-64 w-64 lg:h-80 lg:w-80" — controls the rendered size responsively. */
  className?: string;
}

/**
 * A "liquid glass" portrait: a squircle photo floating on layered frosted-glass
 * panels, with a soft ambient glow and a specular sheen — Apple's visionOS/iOS
 * material language, translated to a static portrait frame.
 */
export function HeroPortrait({ src, alt, className }: HeroPortraitProps) {
  return (
    <div className={cn("relative shrink-0", className)}>
      {/* Ambient color bleeding through the glass from behind */}
      <div
        aria-hidden
        className="absolute -inset-8 -z-10 rounded-[40%] bg-gradient-to-br from-accent/40 via-accent/10 to-transparent blur-3xl"
      />

      {/* Secondary glass layer, offset slightly for depth */}
      <div
        aria-hidden
        className="absolute -inset-3 rounded-[32%] border border-white/15 bg-white/10 backdrop-blur-xl dark:bg-white/[0.04]"
      />

      <motion.div
        whileHover={{ scale: 1.02, rotate: -0.4 }}
        transition={{ duration: 0.4, ease: [0.3, 0.7, 0.2, 1] }}
        className="relative h-full w-full overflow-hidden rounded-[30%] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.55)] ring-1 ring-black/5"
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 320px, 256px"
          priority
          className="object-cover"
        />

        {/* Specular sheen — the "light hitting glass" highlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/40 via-white/5 to-transparent mix-blend-overlay"
        />

        {/* Inner rim light */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[30%] ring-1 ring-inset ring-white/30"
        />
      </motion.div>
    </div>
  );
}
