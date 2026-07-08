"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { industries } from "@/data/industries";

export function IndustriesSection() {
  return (
    <section className="bg-surface py-24 dark:bg-primary-950">
      <div className="container">
        <SectionHeading
          eyebrow="Industries We Serve"
          title="Infrastructure Built Around Your Sector"
          description="Every industry carries a different risk profile and operational rhythm. Our designs start from yours."
        />

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry, i) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                className="flex flex-col rounded-xl2 border border-primary-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary/10 text-secondary dark:bg-highlight/10 dark:text-highlight">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-primary dark:text-white">
                  {industry.name}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-primary-500 dark:text-primary-300">
                  {industry.description}
                </p>
                <Link
                  href={`/industries#${industry.slug}`}
                  className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent"
                >
                  Explore
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
