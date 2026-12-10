"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, FileDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import { HeroPortrait } from "@/components/ui/hero-portrait";
import { socials } from "@/data/socials";
import { siteConfig } from "@/data/site";
import { fadeUp, scaleIn, staggerContainer } from "@/lib/animations";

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
        className="relative mx-auto grid max-w-5xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[320px_1fr] lg:gap-16"
      >
        <motion.div variants={scaleIn} className="mx-auto lg:mx-0">
          <HeroPortrait
            src={siteConfig.heroPhotoUrl}
            alt={siteConfig.name}
            className="h-56 w-56 sm:h-64 sm:w-64 lg:h-80 lg:w-80"
          />
        </motion.div>

        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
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

          <motion.h1
            variants={fadeUp}
            className="text-balance text-4xl font-semibold tracking-tight sm:text-6xl md:text-7xl"
          >
            {siteConfig.name}
          </motion.h1>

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

          <motion.div variants={fadeUp} className="mt-10 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <Button href="#projects" size="lg">
              View Projects
              <ArrowRight size={16} />
            </Button>
            <Button href="#contact" variant="secondary" size="lg">
              Get in Touch
            </Button>
            <Button href={siteConfig.resumeUrl} variant="ghost" size="lg" external={false} download="Mohammed-Walid-Resume.pdf">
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
        </div>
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
