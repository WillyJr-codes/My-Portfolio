"use client";

import { motion } from "framer-motion";
import { Check, FileDown, Mail, MapPin, Phone, Send } from "lucide-react";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { socials } from "@/data/socials";
import { siteConfig } from "@/data/site";
import { fadeUp, staggerContainer } from "@/lib/animations";

interface FormState {
  name: string;
  email: string;
  message: string;
}

const initialState: FormState = { name: "", email: "", message: "" };

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function Contact() {
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = "Your name is required.";
    if (!isValidEmail(form.email)) nextErrors.email = "Enter a valid email address.";
    if (!form.message.trim()) nextErrors.message = "Add a short message.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    // No backend required: hand off to the visitor's own email client, pre-filled.
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;

    setSent(true);
    setForm(initialState);
    setTimeout(() => setSent(false), 4000);
  }

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something."
          description="Have a role, a project, or just want to talk shop? My inbox is open."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal
            className="lg:col-span-2"
            variants={staggerContainer(0.08)}
            delay={0.05}
          >
            <motion.a
              variants={fadeUp}
              href={`mailto:${siteConfig.email}`}
              className="flex items-center gap-3 text-base text-foreground transition-colors hover:text-accent"
            >
              <Mail size={18} className="text-accent" />
              {siteConfig.email}
            </motion.a>
            <motion.a
              variants={fadeUp}
              href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}
              className="mt-4 flex items-center gap-3 text-base text-foreground transition-colors hover:text-accent"
            >
              <Phone size={18} className="text-accent" />
              {siteConfig.phone}
            </motion.a>
            <motion.p variants={fadeUp} className="mt-4 flex items-center gap-3 text-base text-muted-foreground">
              <MapPin size={18} className="text-accent" />
              {siteConfig.location}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-8 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-8">
              <Button href={siteConfig.resumeUrl} variant="secondary" download="Mohammed-Walid-Resume.pdf">
                <FileDown size={16} />
                Download Resume
              </Button>
            </motion.div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-foreground">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-lg border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-accent"
                    placeholder="Jane Doe"
                  />
                  {errors.name && (
                    <p id="name-error" className="mt-1.5 text-xs text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-foreground">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-lg border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-accent"
                    placeholder="jane@company.com"
                  />
                  {errors.email && (
                    <p id="email-error" className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-foreground">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="w-full resize-none rounded-lg border border-border bg-muted px-3.5 py-2.5 text-sm text-foreground outline-none transition-colors focus-visible:border-accent"
                  placeholder="Tell me a bit about the opportunity or project…"
                />
                {errors.message && (
                  <p id="message-error" className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                {sent ? <Check size={16} /> : <Send size={16} />}
                {sent ? "Opening your email client…" : "Send Message"}
              </Button>
              <p className="text-xs text-muted-foreground">
                Submitting opens a pre-filled email in your default mail client — nothing is sent from this page directly.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
