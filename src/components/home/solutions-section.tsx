"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { solutions } from "@/data/solutions";
import { cn } from "@/lib/utils";

export function SolutionsSection() {
  const [expanded, setExpanded] = useState<string | null>(null);
  const featured = solutions.slice(0, 9);

  return (
    <section className="bg-white py-24 dark:bg-primary-900">
      <div className="container">
        <SectionHeading
          eyebrow="What We Deliver"
          title="Solutions Engineered for Enterprise Operations"
          description="From surveillance to structured cabling, every solution is designed as part of one connected infrastructure — not a standalone add-on."
        />

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((solution, i) => {
            const Icon = solution.icon;
            const isOpen = expanded === solution.slug;
            return (
              <motion.div
                key={solution.slug}
                id={solution.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group rounded-xl2 border border-primary-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-400 dark:bg-white/5 dark:text-primary-300">
                    {solution.category}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-primary dark:text-white">
                  {solution.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-300">
                  {solution.summary}
                </p>

                <button
                  onClick={() => setExpanded(isOpen ? null : solution.slug)}
                  className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-accent"
                >
                  {isOpen ? "Hide details" : "View details"}
                  <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  className="overflow-hidden"
                >
                  <ul className="mt-3 space-y-2 border-t border-primary-100 pt-3 dark:border-white/10">
                    {solution.details.map((d) => (
                      <li key={d} className="text-xs leading-relaxed text-primary-500 dark:text-primary-300">
                        · {d}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/solutions" variant="secondary">
            View All Solutions
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
