"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site-config";

const pins = [
  { city: "Trivandrum", x: "27%", y: "78%" },
  { city: "Kochi", x: "24%", y: "68%" },
  { city: "Bangalore", x: "34%", y: "60%" },
  { city: "Riyadh", x: "62%", y: "38%" },
];

export function CoverageMapSection() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="bg-surface py-24 dark:bg-primary-950">
      <div className="container">
        <SectionHeading
          eyebrow="Where We Operate"
          title="Regional Coverage, Local Response"
          description="Four locations giving us direct, on-ground reach across South India and Saudi Arabia."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-5">
          <div className="relative aspect-[16/10] overflow-hidden rounded-xl2 border border-primary-100 bg-primary shadow-card lg:col-span-3 dark:border-white/10">
            <div className="absolute inset-0 bg-grid-pattern opacity-30" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full opacity-20" preserveAspectRatio="none">
              <path d="M20 30 Q 40 10 65 25 T 90 45 Q 80 70 60 80 Q 40 95 25 75 Q 10 55 20 30 Z" fill="none" stroke="#38BDF8" strokeWidth="0.3" />
            </svg>
            {pins.map((pin) => (
              <div key={pin.city} className="absolute -translate-x-1/2 -translate-y-full" style={{ left: pin.x, top: pin.y }}>
                <button
                  onMouseEnter={() => setActive(pin.city)}
                  onMouseLeave={() => setActive(null)}
                  className="relative flex flex-col items-center"
                >
                  <motion.span
                    className="absolute bottom-0 h-3 w-3 rounded-full bg-highlight/40"
                    animate={{ scale: [1, 2.4, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                  />
                  <MapPin
                    className={`h-8 w-8 drop-shadow-lg transition-colors ${
                      active === pin.city ? "text-highlight" : "text-accent"
                    }`}
                    fill="currentColor"
                  />
                  <span className="mt-1 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-semibold text-primary shadow">
                    {pin.city}
                  </span>
                </button>
              </div>
            ))}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-2">
            {siteConfig.locations.map((loc) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`rounded-xl border border-primary-100 bg-white p-5 transition-colors dark:border-white/10 dark:bg-white/[0.03] ${
                  active === loc.city ? "border-accent/40 shadow-card-hover" : ""
                }`}
              >
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-accent" />
                  <p className="font-heading font-semibold text-primary dark:text-white">
                    {loc.city}, {loc.country}
                  </p>
                  {loc.isHQ && (
                    <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                      HQ
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-primary-400">{loc.address}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
