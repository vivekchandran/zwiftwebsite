import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { CtaSection } from "@/components/home/cta-section";
import { solutions, solutionCategories } from "@/data/solutions";

export const metadata: Metadata = {
  title: "Solutions — Surveillance, Networking & Security Infrastructure",
  description:
    "Explore Zwift Solutions' full range of enterprise services: AI CCTV surveillance, enterprise networking, WiFi, structured cabling, access control, biometric systems and maintenance programmes.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Solutions"
        title="Every layer of your infrastructure, engineered together."
        description="From the cabling behind the walls to the analytics on your dashboard — we design, deploy and maintain the full stack."
        breadcrumb="Solutions"
      />

      {solutionCategories.map((category) => {
        const items = solutions.filter((s) => s.category === category);
        return (
          <section key={category} className="border-b border-primary-100/60 bg-white py-20 last:border-0 dark:border-white/10 dark:bg-primary-900 even:bg-surface even:dark:bg-primary-950">
            <div className="container">
              <SectionHeading align="left" eyebrow={category} title={categoryTitle(category)} className="mx-0" />
              <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {items.map((solution) => {
                  const Icon = solution.icon;
                  return (
                    <div
                      key={solution.slug}
                      id={solution.slug}
                      className="rounded-xl2 border border-primary-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="mt-5 font-heading text-lg font-semibold text-primary dark:text-white">
                        {solution.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-300">
                        {solution.summary}
                      </p>
                      <ul className="mt-4 space-y-2 border-t border-primary-100 pt-4 dark:border-white/10">
                        {solution.details.map((d) => (
                          <li key={d} className="text-xs leading-relaxed text-primary-500 dark:text-primary-300">
                            · {d}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <CtaSection />
    </>
  );
}

function categoryTitle(category: string) {
  switch (category) {
    case "Surveillance":
      return "Surveillance & Video Intelligence";
    case "Networking":
      return "Enterprise Networking";
    case "Access & Security":
      return "Access Control & Physical Security";
    case "Infrastructure":
      return "Cabling & Infrastructure";
    case "Advisory":
      return "Advisory & Ongoing Support";
    default:
      return category;
  }
}
