import { Mail } from "lucide-react";
import type { ComponentType } from "react";

import { GithubIcon, LinkedinIcon, type IconProps } from "@/components/ui/icons";

export interface Social {
  label: string;
  href: string;
  icon: ComponentType<IconProps>;
  /** Shown in the contact section next to the icon. */
  handle: string;
}

/** Add or remove entries here — every consumer (navbar, hero, footer, contact) reads from this list. */
export const socials: Social[] = [
  {
    label: "GitHub",
    href: "https://github.com/WillyJr-codes",
    icon: GithubIcon,
    handle: "@WillyJr-codes",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/mohammed-walid",
    icon: LinkedinIcon,
    handle: "mohammed-walid",
  },
  {
    label: "Email",
    href: "mailto:mohammedwalid05@outlook.com",
    icon: Mail,
    handle: "mohammedwalid05@outlook.com",
  },
];
