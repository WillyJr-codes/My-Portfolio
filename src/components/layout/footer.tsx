import { Heart } from "lucide-react";

import { socials } from "@/data/socials";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-10 text-sm text-muted-foreground sm:flex-row sm:justify-between">
        <p>
          &copy; {year} {siteConfig.name}. All rights reserved.
        </p>

        <div className="flex items-center gap-5">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="transition-colors hover:text-foreground"
              aria-label={social.label}
            >
              <social.icon size={18} />
            </a>
          ))}
        </div>

        <p className="flex items-center gap-1.5">
          Built with <Heart size={14} className="fill-accent text-accent" /> using Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
