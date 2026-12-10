"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";

import { originOf, switchTheme } from "@/lib/theme-transition";

/**
 * Flips between dark and light with LOOP's circular reveal, growing from the
 * toggle itself. Both icons are always rendered and swapped with CSS (see
 * `.theme-icon` in globals.css), so server and client markup match.
 */
export function ThemeToggle() {
  const { setTheme } = useTheme();

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const isLight = document.documentElement.classList.contains("light");
    switchTheme(isLight ? "dark" : "light", setTheme, originOf(event.currentTarget));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between dark and light theme"
      className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground active:translate-y-px"
    >
      <Moon size={18} className="theme-icon theme-icon-moon absolute" />
      <Sun size={18} className="theme-icon theme-icon-sun absolute" />
    </button>
  );
}
