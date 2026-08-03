"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Command, ExternalLink, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

import { projects } from "@/data/projects";
import { siteConfig } from "@/data/site";
import { socials } from "@/data/socials";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface PaletteItem {
  id: string;
  label: string;
  hint: string;
  action: () => void;
  external?: boolean;
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  useLockBodyScroll(open);

  function closePalette() {
    setOpen(false);
    setQuery("");
    setActiveIndex(0);
  }

  const items = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = siteConfig.nav.map((n) => ({
      id: `nav-${n.href}`,
      label: n.label,
      hint: "Section",
      action: () => router.push(n.href),
    }));

    const projectItems: PaletteItem[] = projects.map((p) => ({
      id: `project-${p.slug}`,
      label: p.title,
      hint: "Project",
      action: () => router.push(`#projects`),
    }));

    const socialItems: PaletteItem[] = socials.map((s) => ({
      id: `social-${s.label}`,
      label: s.label,
      hint: s.handle,
      action: () => window.open(s.href, "_blank", "noopener,noreferrer"),
      external: true,
    }));

    return [...navItems, ...projectItems, ...socialItems];
  }, [router]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((item) => item.label.toLowerCase().includes(q));
  }, [items, query]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      const isToggleCombo = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (isToggleCombo) {
        event.preventDefault();
        if (open) {
          closePalette();
        } else {
          setOpen(true);
        }
        return;
      }
      if (!open) return;

      if (event.key === "Escape") closePalette();
      if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((i) => Math.min(i + 1, filtered.length - 1));
      }
      if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((i) => Math.max(i - 1, 0));
      }
      if (event.key === "Enter") {
        const item = filtered[activeIndex];
        if (item) {
          item.action();
          closePalette();
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
     
  }, [open, filtered, activeIndex]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="hidden items-center gap-2 rounded-lg border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground sm:flex"
        aria-label="Open command palette"
      >
        <Search size={14} />
        <span>Search</span>
        <span className="ml-3 flex items-center gap-0.5 rounded border border-border bg-background px-1.5 py-0.5 text-[10px]">
          <Command size={10} /> K
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-start justify-center bg-black/50 px-4 pt-[15vh] backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={closePalette}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
          >
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-background-elevated shadow-2xl"
            >
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search size={16} className="text-muted-foreground" />
                <input
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(0);
                  }}
                  placeholder="Jump to a section, project, or link…"
                  className="w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
              </div>

              <ul className="max-h-80 overflow-y-auto p-2">
                {filtered.length === 0 && (
                  <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                    No results for &ldquo;{query}&rdquo;
                  </li>
                )}
                {filtered.map((item, index) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(index)}
                      onClick={() => {
                        item.action();
                        closePalette();
                      }}
                      className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        index === activeIndex
                          ? "bg-accent-soft text-foreground"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        {item.label}
                        <span className="text-xs text-muted-foreground">{item.hint}</span>
                      </span>
                      {item.external ? <ExternalLink size={14} /> : <ArrowRight size={14} />}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
