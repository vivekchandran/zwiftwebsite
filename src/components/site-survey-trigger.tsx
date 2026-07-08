"use client";

import { useSiteSurvey } from "@/components/site-survey-context";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "whatsapp";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-accent text-white shadow-card hover:bg-secondary hover:shadow-card-hover hover:-translate-y-0.5",
  secondary: "bg-primary text-white hover:bg-primary-700 hover:-translate-y-0.5 shadow-card",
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

export function SiteSurveyTrigger({
  children,
  variant = "outline",
  size = "md",
  className,
}: {
  children: React.ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}) {
  const { open } = useSiteSurvey();
  return (
    <button
      onClick={open}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
    >
      {children}
    </button>
  );
}
