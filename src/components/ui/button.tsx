import { cva, type VariantProps } from "class-variance-authority";
import { motion, type HTMLMotionProps } from "framer-motion";
import Link from "next/link";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "overflow-hidden bg-accent text-accent-foreground hover:brightness-110 before:pointer-events-none before:absolute before:inset-0 before:-translate-x-full before:bg-linear-to-r before:from-transparent before:via-white/35 before:to-transparent before:transition-transform before:duration-700 before:ease-(--ease-loop) hover:before:translate-x-full motion-reduce:before:hidden",
        secondary:
          "bg-muted text-foreground border border-border hover:border-border-strong hover:bg-background-elevated",
        ghost: "text-foreground hover:bg-muted",
        link: "text-accent underline-offset-4 hover:underline",
      },
      size: {
        sm: "h-9 px-3.5",
        md: "h-11 px-5",
        lg: "h-12 px-6 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

interface BaseButtonProps extends VariantProps<typeof buttonVariants> {
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton extends BaseButtonProps, Omit<HTMLMotionProps<"button">, "children"> {
  href?: undefined;
}

interface ButtonAsLink extends BaseButtonProps {
  href: string;
  external?: boolean;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Primary interactive button. Pass `href` to render as a link, omit it for a native button. */
export function Button(props: ButtonProps) {
  const { className, variant, size, children } = props;
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href) {
    const { href, external, download } = props;
    const isExternal = external ?? href.startsWith("http");

    // Downloads use a plain anchor so client-side routing never intercepts the click.
    if (download) {
      return (
        <motion.span whileTap={{ y: 1 }} className="inline-block">
          <a href={href} className={classes} download={download}>
            {children}
          </a>
        </motion.span>
      );
    }

    return (
      <motion.span whileTap={{ y: 1 }} className="inline-block">
        <Link
          href={href}
          className={classes}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          download={download}
        >
          {children}
        </Link>
      </motion.span>
    );
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { variant: _variant, size: _size, className: _className, children: _children, ...rest } =
    props as ButtonAsButton;

  return (
    <motion.button whileTap={{ y: 1 }} className={classes} {...rest}>
      {children}
    </motion.button>
  );
}
