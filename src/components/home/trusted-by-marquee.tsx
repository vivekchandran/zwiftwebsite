import { SectionHeading } from "@/components/ui/section-heading";
import { clientLogos } from "@/data/clients";

export function TrustedByMarquee() {
  const first = clientLogos.slice(0, Math.ceil(clientLogos.length / 2));
  const second = clientLogos.slice(Math.ceil(clientLogos.length / 2));

  return (
    <section className="border-b border-primary-100/60 bg-white py-16 dark:border-white/10 dark:bg-primary-900">
      <div className="container">
        <SectionHeading title="Trusted by Leading Businesses Across Industries" />
      </div>

      <div className="relative mt-12 space-y-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-primary-900" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-primary-900" />

        <MarqueeRow logos={first} direction="animate-marquee" />
        <MarqueeRow logos={second} direction="animate-marquee-reverse" />
      </div>
    </section>
  );
}

function MarqueeRow({
  logos,
  direction,
}: {
  logos: { name: string; industry: string }[];
  direction: string;
}) {
  const loop = [...logos, ...logos];
  return (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-4 pr-4 ${direction}`}>
        {loop.map((client, i) => (
          <div
            key={`${client.name}-${i}`}
            className="flex h-16 w-48 shrink-0 items-center justify-center rounded-xl border border-primary-100/70 bg-primary-50/60 px-4 text-center text-sm font-semibold text-primary-300 grayscale transition-all duration-300 hover:scale-105 hover:text-secondary hover:grayscale-0 dark:border-white/10 dark:bg-white/[0.03] dark:text-primary-400 dark:hover:text-highlight"
          >
            {client.name}
          </div>
        ))}
      </div>
    </div>
  );
}
