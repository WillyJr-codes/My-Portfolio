"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/experience";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where the work happened."
          description="Project-driven experience alongside my degree — no formal job history yet, but plenty of shipped code."
        />

        <motion.ol
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="relative mt-14 flex flex-col gap-8 border-l border-border pl-8 sm:pl-10"
        >
          {experience.map((entry) => {
            const Icon = entry.type === "education" ? GraduationCap : Briefcase;
            return (
              <motion.li key={`${entry.organization}-${entry.period}`} variants={fadeUp} className="relative">
                <span className="absolute -left-[41px] top-0 flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background-elevated text-accent sm:-left-[49px]">
                  <Icon size={15} />
                </span>

                <Card className="p-6">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="font-semibold text-foreground">{entry.role}</h3>
                    {entry.current && <Badge variant="accent">Current</Badge>}
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{entry.organization}</p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">{entry.period}</p>

                  <ul className="mt-4 space-y-2">
                    {entry.bullets.map((bullet) => (
                      <li key={bullet} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </Card>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </section>
  );
}
