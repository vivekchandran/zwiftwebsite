"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { blogPosts, blogCategories } from "@/data/blog";
import { cn } from "@/lib/utils";

export function BlogGrid() {
  const [filter, setFilter] = useState<string>("All");
  const filtered = filter === "All" ? blogPosts : blogPosts.filter((p) => p.category === filter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {["All", ...blogCategories].map((cat) => (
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
        {filtered.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex flex-col rounded-xl2 border border-primary-100 bg-white p-6 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10 dark:bg-white/[0.03]"
          >
            <span className="w-fit rounded-full bg-accent/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-accent">
              {post.category}
            </span>
            <h3 className="mt-4 font-heading text-lg font-semibold text-primary transition-colors group-hover:text-accent dark:text-white">
              {post.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-primary-500 dark:text-primary-300">
              {post.excerpt}
            </p>
            <div className="mt-5 flex items-center justify-between text-xs text-primary-400">
              <span className="flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" />
                {new Date(post.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
              </span>
              <span className="flex items-center gap-1 font-semibold text-accent">
                Read more <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
