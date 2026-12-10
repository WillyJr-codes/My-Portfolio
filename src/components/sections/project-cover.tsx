import { ClipboardList, Code2, Gamepad2 } from "lucide-react";

import type { ProjectCategory } from "@/data/projects";

const categoryIcon: Record<ProjectCategory, typeof Code2> = {
  "Full-Stack": Code2,
  Requirements: ClipboardList,
  "Game Dev": Gamepad2,
};

/**
 * Generated abstract cover used when a project has no screenshot yet.
 * Swap it out by setting `image` on the project entry in src/data/projects.ts.
 */
export function ProjectCover({
  title,
  category,
}: {
  title: string;
  category: ProjectCategory;
}) {
  const Icon = categoryIcon[category];
  const initials = title
    .split(" ")
    .filter((word) => /[a-zA-Z0-9]/.test(word[0] ?? ""))
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-accent-soft via-background-elevated to-background">
      <div className="absolute inset-0 bg-grid opacity-40 [mask-image:radial-gradient(ellipse_70%_70%_at_50%_50%,black,transparent)]" />
      <span className="relative font-mono text-4xl font-semibold tracking-tight text-foreground/15">
        {initials}
      </span>
      <Icon className="absolute bottom-4 right-4 text-accent/50" size={22} />
    </div>
  );
}
