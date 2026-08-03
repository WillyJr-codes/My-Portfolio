/**
 * Single source of truth for site-wide copy, SEO metadata, and branding.
 * Edit this file to re-point the whole portfolio at a different person —
 * nothing below should ever need to change in a component.
 */

export const siteConfig = {
  name: "Mohammed Walid",
  initials: "MW",
  title: "Full-Stack Software Engineer",
  tagline: "Software Engineering Student @ GIU",
  location: "Cairo, Egypt",

  /** Shown in the hero, kept short — one or two sentences. */
  shortBio:
    "I build full-stack applications across the MERN and NestJS ecosystems — REST APIs, schema design, authentication, and systems that hold up under concurrent writes.",

  /** Longer version for the About section. */
  bio: "Software Engineering student at the German International University (GIU), building full-stack applications across the MERN and NestJS ecosystems. I'm backend-focused — REST API design, schema modeling, authentication, and microservice integration — but I ship the frontend too, from admin dashboards to booking UIs. Recent work includes a payroll-tracking microservice inside a 7-service HR platform, and booking systems that handle concurrent writes correctly under load.",

  currentlyBuilding: {
    label: "Currently building",
    title: "Study Buddy Matcher",
    description: "An event-driven microservices platform for matching study partners.",
    stack: ["Prisma", "NeonDB", "GraphQL", "Kafka", "Docker", "React"],
  },

  email: "mohammedwalid05@outlook.com",
  phone: "+20 114 010 4665",

  /** Used for canonical URLs and OG metadata — update once you have a domain. */
  url: "https://mohammedwalid.dev",

  resumeUrl: "/resume.pdf",

  /** Shown next to the name in the hero. Swap /public/avatar.svg for a real photo (jpg/png/webp) and update this path. */
  avatarUrl: "/avatar.svg",

  keywords: [
    "Mohammed Walid",
    "Full-Stack Developer",
    "Software Engineer",
    "Next.js",
    "NestJS",
    "React",
    "TypeScript",
    "Node.js",
    "Portfolio",
  ],

  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  languagesSpoken: [
    { name: "Arabic", level: "Native" },
    { name: "English", level: "C1" },
    { name: "German", level: "B2" },
    { name: "Spanish", level: "A1" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
