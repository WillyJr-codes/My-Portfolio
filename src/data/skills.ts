import type { LucideIcon } from "lucide-react";
import {
  Boxes,
  Braces,
  Code2,
  Database,
  GitBranch,
  Layers,
  Server,
  Terminal,
} from "lucide-react";

export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: string[];
}

/** Grouped by the same headings used on the CV — add a category or reorder items freely. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: Braces,
    skills: ["TypeScript", "JavaScript", "Python", "Java", "C++", "SQL", "HTML/CSS"],
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "NestJS", "Express", "REST APIs", "Microservices", "Kafka", "GraphQL"],
  },
  {
    title: "Frontend",
    icon: Code2,
    skills: ["React", "Next.js", "Vue.js", "Angular"],
  },
  {
    title: "Databases",
    icon: Database,
    skills: ["MongoDB (Mongoose)", "PostgreSQL (NeonDB)", "Prisma"],
  },
  {
    title: "Tools",
    icon: Terminal,
    skills: ["Git", "Postman", "npm", "AWS", "Docker"],
  },
];

/** Optional extras surfaced as a compact icon row in About, next to the category grid in Skills. */
export const coreStack: { name: string; icon: LucideIcon }[] = [
  { name: "System Design", icon: Layers },
  { name: "Microservices", icon: Boxes },
  { name: "Git Workflow", icon: GitBranch },
];
