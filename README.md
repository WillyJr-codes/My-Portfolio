# Mohammed Walid — Portfolio

A minimalistic, premium-feeling developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
npm run lint    # eslint
```

## Stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** — design tokens live as CSS variables in `src/app/globals.css` under `@theme`, not a `tailwind.config.js`
- **Framer Motion** for scroll reveals, stagger, and micro-interactions
- **next-themes** for the dark/light toggle
- **lucide-react** for icons

## Customizing content

Every piece of copy on the site lives in `src/data/` — components never hardcode text. To make this your own, edit:

| File | Controls |
| --- | --- |
| `src/data/site.ts` | Name, title, bio, contact info, nav links, SEO metadata, resume URL |
| `src/data/socials.ts` | GitHub / LinkedIn / email links shown in the navbar, hero, footer, and contact section |
| `src/data/skills.ts` | Skill categories and the icons/tags inside each |
| `src/data/projects.ts` | Every project card — title, description, tech stack, links, featured flag, category |
| `src/data/experience.ts` | The Experience timeline entries |

No other file needs to change for a content update.

### Swapping the accent color

Everything themes off one CSS variable. In `src/app/globals.css`, change `--accent` (and `--accent-soft`) under `:root` (dark) and `:root.light` — every button, badge, link, and highlight updates automatically.

### Project cover images

Projects without an `image` field automatically render a generated gradient cover (see `src/components/sections/project-cover.tsx`) instead of a broken image. To use a real screenshot, drop it in `public/projects/` and set `image: "/projects/your-file.png"` on that project's entry in `src/data/projects.ts`.

### Resume

`public/resume.pdf` is served at `/resume.pdf` and linked from the hero and contact section — replace the file to update it everywhere at once.

### Hero photo

The hero shows a large squircle portrait on the left in a "liquid glass" frame — layered frosted panels, an ambient color glow, and a specular sheen (`src/components/ui/hero-portrait.tsx`). It points at `public/avatar.jpg` — drop a different photo in `public/` and update `heroPhotoUrl` in `src/data/site.ts` to swap it. Stick to standard extensions (`.jpg`, `.png`, `.webp`) — Next.js's production image optimizer rejects less common ones like `.jfif` with a 400.

## Architecture

```
src/
  app/            Routes, layout, metadata, sitemap.ts, robots.ts, generated icon/OG image
  components/
    ui/           Small, reusable primitives (Button, Badge, Card, Reveal, ThemeToggle, HeroPortrait…)
    layout/       Navbar, Footer, ThemeProvider, PageTransition
    sections/     One component per homepage section (Hero, About, Skills, Projects, Experience, Contact)
  data/           All portfolio content — the only place you should need to edit
  hooks/          useActiveSection, useScrollProgress, useLockBodyScroll
  lib/            cn() class helper, shared Framer Motion variants
```

## Notable features

- Scroll progress bar, back-to-top button, active-section nav highlighting with an animated underline
- Project search + category filtering
- Contact form validates client-side and hands off to a `mailto:` link — no backend or API keys required
- Every animation respects `prefers-reduced-motion`
- Generated favicon and Open Graph image (`src/app/icon.tsx`, `src/app/opengraph-image.tsx`) — no static image files to keep in sync

## Deploying

The easiest path is [Vercel](https://vercel.com/new): push this repo and import it. Before going live, update `url` in `src/data/site.ts` to your real domain — it feeds `metadataBase`, the sitemap, and `robots.ts`.

## A note on project links

`payrollTracking` in `src/data/projects.ts` points at a real, verified repo (`github.com/WillyJr-codes/payrollTracking`). The Restaurant Reservation System, Online Ticketing System, Study Buddy Matcher, and the two game-dev projects couldn't be matched to a public repo automatically — their `githubUrl` currently falls back to the GitHub profile. Update those four entries with the exact repo URLs when you have them.
