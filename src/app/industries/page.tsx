import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/home/cta-section";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Zwift Solutions delivers surveillance, networking and access control infrastructure tailored to corporate, healthcare, education, manufacturing, retail, hospitality, warehousing, residential, government and financial sectors.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Infrastructure designed around your sector's real risks."
        description="Every industry has a different threat profile, compliance requirement and operational rhythm. Our designs start from yours."
        breadcrumb="Industries"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {industries.map((industry) => {
            const Icon = industry.icon;
            return (
              <div
                key={industry.slug}
                id={industry.slug}
                className="flex flex-col rounded-xl2 border border-primary-100 bg-surface p-8 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary dark:bg-highlight/10 dark:text-highlight">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-heading text-xl font-semibold text-primary dark:text-white">
                  {industry.name}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-primary-500 dark:text-primary-300">
                  {industry.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {industry.needs.map((need) => (
                    <span
                      key={need}
                      className="rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-500 dark:bg-white/5 dark:text-primary-300"
                    >
                      {need}
                    </span>
                  ))}
                </div>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-accent"
                >
                  Discuss Your Requirement
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
