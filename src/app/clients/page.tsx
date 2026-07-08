import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/home/cta-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { clientLogos } from "@/data/clients";

export const metadata: Metadata = {
  title: "Our Clients",
  description:
    "700+ business clients across corporate, healthcare, education, manufacturing, retail, hospitality, warehousing, residential, government and financial sectors trust Zwift Solutions.",
  alternates: { canonical: "/clients" },
};

export default function ClientsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Clients"
        title="700+ Businesses Trust Zwift with Their Infrastructure"
        description="From single-site offices to multi-location enterprises, our clients share one expectation: infrastructure that simply works."
        breadcrumb="Clients"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {clientLogos.map((client) => (
              <div
                key={client.name}
                className="flex h-24 flex-col items-center justify-center gap-1 rounded-xl2 border border-primary-100 bg-surface px-3 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
              >
                <span className="text-sm font-semibold text-primary-500 grayscale transition-all hover:text-secondary hover:grayscale-0 dark:text-primary-300 dark:hover:text-highlight">
                  {client.name}
                </span>
                <span className="text-[10px] uppercase tracking-wider text-primary-300 dark:text-primary-500">
                  {client.industry}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
      <CtaSection />
    </>
  );
}
