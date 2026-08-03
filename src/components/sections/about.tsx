import { Layers, MapPin, Sparkles } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { coreStack } from "@/data/skills";
import { siteConfig } from "@/data/site";
import { staggerContainer } from "@/lib/animations";

/** Condensed "at a glance" milestones — the full, detailed timeline lives in the Experience section. */
const milestones = [
  { label: "GIU begins", period: "Oct 2023" },
  { label: "Ticketing System", period: "Mar 2025" },
  { label: "HR System", period: "Sep 2025" },
  { label: "Study Buddy Matcher", period: "2026" },
];

export function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About"
          title="Backend-focused, full-stack capable."
          description="A quick look at how I got here and what I'm building now."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-3" delay={0.05}>
            <div className="space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>{siteConfig.bio}</p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
              <MapPin size={16} />
              {siteConfig.location}
            </div>

            <div className="mt-10">
              <p className="mb-3 flex items-center gap-2 text-sm font-medium text-foreground">
                <Layers size={16} className="text-accent" />
                Core focus
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((item) => (
                  <Badge key={item.name} variant="outline">
                    {item.name}
                  </Badge>
                ))}
              </div>
            </div>

            <div className="mt-10">
              <p className="mb-4 text-sm font-medium text-foreground">Timeline</p>
              <ol className="relative flex flex-col gap-6 border-l border-border pl-6 sm:flex-row sm:gap-0 sm:border-l-0 sm:border-t sm:pl-0 sm:pt-6">
                {milestones.map((milestone) => (
                  <li key={milestone.label} className="relative flex-1 sm:px-4">
                    <span className="absolute -left-[29px] top-0 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-accent-soft sm:-top-[33px] sm:left-4" />
                    <p className="text-sm font-medium text-foreground">{milestone.label}</p>
                    <p className="font-mono text-xs text-muted-foreground">{milestone.period}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal
            className="lg:col-span-2"
            variants={staggerContainer(0.08)}
            delay={0.1}
          >
            <Card className="p-6">
              <div className="flex items-center gap-2 text-sm font-medium text-accent">
                <Sparkles size={16} />
                {siteConfig.currentlyBuilding.label}
              </div>
              <h3 className="mt-3 text-xl font-semibold">
                {siteConfig.currentlyBuilding.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {siteConfig.currentlyBuilding.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {siteConfig.currentlyBuilding.stack.map((tech) => (
                  <Badge key={tech}>{tech}</Badge>
                ))}
              </div>
            </Card>

            <Card className="mt-4 p-6">
              <p className="text-sm font-medium text-foreground">Languages</p>
              <ul className="mt-4 space-y-3">
                {siteConfig.languagesSpoken.map((lang) => (
                  <li
                    key={lang.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{lang.name}</span>
                    <span className="font-mono text-xs text-foreground">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
