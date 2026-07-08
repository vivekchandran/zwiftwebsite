"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { projects, projectCategories } from "@/data/projects";
import { cn } from "@/lib/utils";

export function FeaturedProjectsSection() {
  const [filter, setFilter] = useState<string>("All");
  const filtered = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section className="bg-white py-24 dark:bg-primary-900">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title="Infrastructure Delivered Across India & Saudi Arabia"
          description="A selection of engagements spanning corporate, residential, industrial, healthcare, education and retail environments."
        />

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {["All", ...projectCategories].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                filter === cat
                  ? "border-accent bg-accent text-white"
                  : "border-primary-100 text-primary-500 hover:border-accent hover:text-accent dark:border-white/10 dark:text-primary-300"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project, i) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (i % 3) * 0.08 }}
              className="group overflow-hidden rounded-xl2 border border-primary-100 bg-white shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-primary/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-highlight backdrop-blur">
                  {project.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-1.5 text-xs text-primary-400">
                  <MapPin className="h-3.5 w-3.5" />
                  {project.location} · {project.year}
                </div>
                <h3 className="mt-2 font-heading text-lg font-semibold text-primary dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-300">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.services.slice(0, 2).map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-primary-50 px-2.5 py-1 text-[11px] font-medium text-primary-500 dark:bg-white/5 dark:text-primary-300"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href="/projects" variant="secondary">
            View All Projects
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
