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
        primary: "bg-accent text-accent-foreground hover:brightness-110",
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
    return (
      <motion.span whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className="inline-block">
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
    <motion.button whileHover={{ y: -1 }} whileTap={{ scale: 0.98 }} className={classes} {...rest}>
      {children}
    </motion.button>
  );
}
