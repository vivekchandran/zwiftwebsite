import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-secondary dark:border-highlight/30 dark:bg-highlight/10 dark:text-highlight",
        className
      )}
    >
      {children}
    </span>
  );
}
