import { SectionHeading } from "@/components/ui/section-heading";
import { brands } from "@/data/brands";

export function BrandsSection() {
  return (
    <section className="bg-surface py-24 dark:bg-primary-950">
      <div className="container">
        <SectionHeading
          eyebrow="Technology Partners"
          title="Built on Established, Trusted Hardware"
          description="We design around proven manufacturers — selecting the right platform for each project rather than a single house brand."
        />

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {brands.map((brand) => (
            <div
              key={brand.name}
              className="flex h-24 items-center justify-center rounded-xl2 border border-primary-100 bg-white px-4 text-center text-sm font-semibold text-primary-400 grayscale transition-all duration-300 hover:-translate-y-1 hover:text-secondary hover:shadow-card-hover hover:grayscale-0 dark:border-white/10 dark:bg-white/[0.03] dark:text-primary-300 dark:hover:text-highlight"
            >
              {brand.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
