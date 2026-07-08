import { cn } from "@/lib/utils";

export function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "group relative rounded-xl2 border border-primary-100/60 bg-white/80 p-6 shadow-card backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/5 dark:bg-white/[0.03]",
        className
      )}
    >
      {children}
    </div>
  );
}
