"use client";

import { useState } from "react";
import Image from "next/image";
import { galleryItems } from "@/data/gallery";
import { cn } from "@/lib/utils";

const categories = ["All", "Networking", "Surveillance", "Access Control", "Infrastructure", "Team"];

export function GalleryGrid() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? galleryItems : galleryItems.filter((g) => g.category === filter);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-2">
        {categories.map((cat) => (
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

      <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
        {filtered.map((item, i) => (
          <div
            key={item.image}
            className="group relative mb-5 break-inside-avoid overflow-hidden rounded-xl2 border border-primary-100 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-card-hover dark:border-white/10"
            style={{ aspectRatio: i % 3 === 0 ? "4/5" : "4/3" }}
          >
            <Image
              src={item.image}
              alt={item.label}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-900/80 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{item.label}</p>
              <p className="text-xs text-primary-300">{item.category}</p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
