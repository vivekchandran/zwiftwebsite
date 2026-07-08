"use client";

import { PhoneCall, X } from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/lib/site-config";

export function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="relative z-[60] bg-primary text-white">
      <div className="container flex items-center justify-center gap-3 py-2 text-xs sm:text-sm">
        <span className="hidden text-center sm:inline">
          Need Immediate Assistance? Our Technical Team is Available 24×7.
        </span>
        <span className="text-center sm:hidden">24×7 Technical Support Available</span>
        <a
          href={`tel:${siteConfig.phoneHref}`}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-highlight/15 px-3 py-1 font-semibold text-highlight transition-colors hover:bg-highlight/25"
        >
          <PhoneCall className="h-3.5 w-3.5" />
          Call Now
        </a>
        <button
          onClick={() => setVisible(false)}
          aria-label="Dismiss announcement"
          className="absolute right-4 text-primary-300 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
