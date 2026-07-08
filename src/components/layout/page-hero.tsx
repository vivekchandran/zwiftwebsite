import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: string;
}) {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="absolute inset-0 bg-radial-fade" />
      <div className="container relative">
        <nav className="flex items-center gap-1.5 text-xs text-primary-400">
          <Link href="/" className="hover:text-highlight">Home</Link>
          <ChevronRight className="h-3 w-3" />
          <span className="text-primary-200">{breadcrumb}</span>
        </nav>
        {eyebrow && <Badge className="mt-6">{eyebrow}</Badge>}
        <h1 className="mt-5 max-w-3xl font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-primary-300 sm:text-lg">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
