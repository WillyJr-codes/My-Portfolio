"use client";

import { motion } from "framer-motion";
import Image from "next/image";

import { cn } from "@/lib/utils";

interface AvatarProps {
  src: string;
  alt: string;
  /** Tailwind size classes, e.g. "h-18 w-18 sm:h-24 sm:w-24" — controls the rendered size responsively. */
  className?: string;
}

/** Circular portrait with a subtle accent ring — used next to the name in the hero. */
export function Avatar({ src, alt, className }: AvatarProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "relative shrink-0 overflow-hidden rounded-full ring-1 ring-border ring-offset-4 ring-offset-background shadow-lg shadow-black/10",
        className,
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="112px"
        priority
        className="object-cover"
      />
    </motion.div>
  );
}
