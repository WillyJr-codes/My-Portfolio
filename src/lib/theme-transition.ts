/** LOOP's easing curve, shared by every animation on the site. */
export const EASE_LOOP = "cubic-bezier(0.3, 0.7, 0.2, 1)";

export type Theme = "dark" | "light";

/**
 * Switches the theme with a circular reveal that grows from `origin`
 * (the toggle that was clicked). Falls back to an instant switch when the
 * browser lacks the View Transitions API or the user prefers reduced motion.
 *
 * `setTheme` is next-themes' setter and still owns storage; the class is
 * applied here first so the browser can snapshot the new look.
 */
export function switchTheme(next: Theme, setTheme: (theme: string) => void, origin?: { x: number; y: number }) {
  const root = document.documentElement;

  const apply = () => {
    root.classList.remove("dark", "light");
    root.classList.add(next);
    root.style.colorScheme = next;
    setTheme(next);
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || typeof document.startViewTransition !== "function") {
    apply();
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

  const transition = document.startViewTransition(apply);
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: EASE_LOOP, pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {
      // The switch already happened; only the animation was skipped.
    });
}

/** Centre of the element that was clicked, used as the reveal's origin. */
export function originOf(target: EventTarget | null): { x: number; y: number } | undefined {
  if (!(target instanceof Element)) return undefined;
  const r = target.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}
