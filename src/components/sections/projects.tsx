"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";

import { SectionHeading } from "@/components/ui/section-heading";
import { projectCategories, projects, type ProjectCategory } from "@/data/projects";
import { staggerContainer } from "@/lib/animations";
import { cn } from "@/lib/utils";

import { ProjectCard } from "./project-card";

type Filter = "All" | ProjectCategory;

const filters: Filter[] = ["All", ...projectCategories];

export function Projects() {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter = filter === "All" || project.category === filter;
      const matchesQuery =
        query.trim() === "" ||
        project.title.toLowerCase().includes(query.toLowerCase()) ||
        project.stack.some((tech) => tech.toLowerCase().includes(query.toLowerCase()));
      return matchesFilter && matchesQuery;
    });
  }, [filter, query]);

  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built."
          description="Full-stack platforms, cloud work, team coursework, and a couple of game-dev side projects."
        />

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={cn(
                  "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors",
                  filter === item
                    ? "text-accent-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {filter === item && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="absolute inset-0 rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative">{item}</span>
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={15}
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search projects…"
              aria-label="Search projects"
              className="w-full rounded-lg border border-border bg-muted py-2 pl-9 pr-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-accent"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <motion.div
            key={filter + query}
            variants={staggerContainer(0.08)}
            initial="hidden"
            animate="visible"
            className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </motion.div>
        ) : (
          <p className="mt-16 text-center text-sm text-muted-foreground">
            No projects match &ldquo;{query}&rdquo;.
          </p>
        )}
      </div>
    </section>
  );
}
