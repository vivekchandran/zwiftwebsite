import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-card hover:bg-secondary hover:shadow-card-hover hover:-translate-y-0.5",
  secondary:
    "bg-primary text-white hover:bg-primary-700 hover:-translate-y-0.5 shadow-card",
  outline:
    "border border-primary/15 dark:border-white/15 text-primary dark:text-white hover:border-accent hover:text-accent bg-transparent",
  ghost: "text-primary dark:text-white hover:bg-primary/5 dark:hover:bg-white/5",
  whatsapp: "bg-[#25D366] text-white hover:bg-[#1EBE57] shadow-card hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
};

const base =
  "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 disabled:opacity-50 disabled:pointer-events-none";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = CommonProps &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };

type ButtonAsLink = CommonProps &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

type ButtonAsAnchor = CommonProps &
  ComponentPropsWithoutRef<"a"> & { href: string; external: true };

type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

export function Button(props: ButtonProps) {
  const { variant = "primary", size = "md", className, children } = props;
  const classes = cn(base, variantClasses[variant], sizeClasses[size], className);

  if ("href" in props && props.href) {
    if ("external" in props && props.external) {
      const { href, className: _c, variant: _v, size: _s, children: _ch, external: _e, ...rest } = props;
      return (
        <a href={href} target="_blank" rel="noreferrer" className={classes} {...rest}>
          {children}
        </a>
      );
    }
    const { href, className: _c, variant: _v, size: _s, children: _ch, ...rest } =
      props as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { className: _c, variant: _v, size: _s, children: _ch, ...rest } = props as ButtonAsButton;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
