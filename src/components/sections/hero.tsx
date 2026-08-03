"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";

import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { socials } from "@/data/socials";
import { siteConfig } from "@/data/site";
import { fadeUp, staggerContainer } from "@/lib/animations";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-16"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,black_10%,transparent_75%)]" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-10%] h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]"
        animate={
          shouldReduceMotion
            ? undefined
            : { y: [0, 24, 0], opacity: [0.5, 0.7, 0.5] }
        }
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        variants={staggerContainer(0.09)}
        initial="hidden"
        animate="visible"
        className="relative mx-auto flex max-w-4xl flex-col items-start px-6"
      >
        <motion.span
          variants={fadeUp}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-muted px-3.5 py-1.5 text-sm text-muted-foreground"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          {siteConfig.tagline}
        </motion.span>

        <motion.div variants={fadeUp} className="flex items-center gap-5 sm:gap-6">
          <Avatar
            src={siteConfig.avatarUrl}
            alt={siteConfig.name}
            className="h-16 w-16 sm:h-24 sm:w-24"
          />
          <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl">
            {siteConfig.name}
          </h1>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="mt-4 text-balance text-xl font-medium text-muted-foreground sm:text-2xl"
        >
          {siteConfig.title}
        </motion.p>

        <motion.p
          variants={fadeUp}
          className="mt-6 max-w-xl text-balance text-base leading-relaxed text-muted-foreground sm:text-lg"
        >
          {siteConfig.shortBio}
        </motion.p>

        <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center gap-3">
          <Button href="#projects" size="lg">
            View Projects
            <ArrowRight size={16} />
          </Button>
          <Button href="#contact" variant="secondary" size="lg">
            Get in Touch
          </Button>
          <Button href={siteConfig.resumeUrl} variant="ghost" size="lg" external={false} download>
            <FileDown size={16} />
            Resume
          </Button>
        </motion.div>

        <motion.div variants={fadeUp} className="mt-12 flex items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={social.label}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              <social.icon size={20} />
            </a>
          ))}
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-10 left-1/2 hidden -translate-x-1/2 text-muted-foreground sm:block"
        animate={shouldReduceMotion ? undefined : { y: [0, 6, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
