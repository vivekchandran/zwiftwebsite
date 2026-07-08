"use client";

import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, PhoneCall } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function FloatingWidgets() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-6 right-5 z-40 flex flex-col items-center gap-3 sm:bottom-8 sm:right-8">
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-primary-100 bg-white text-primary shadow-card transition-transform hover:-translate-y-1 dark:border-white/10 dark:bg-primary-800 dark:text-white"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
      <a
        href={`tel:${siteConfig.phoneHref}`}
        aria-label="Call us"
        className="flex h-13 w-13 h-13 items-center justify-center rounded-full bg-accent text-white shadow-glow transition-transform hover:-translate-y-1 hover:bg-secondary"
        style={{ height: 52, width: 52 }}
      >
        <PhoneCall className="h-5 w-5" />
      </a>
      <a
        href={buildWhatsAppLink("Hello Zwift Solutions, I would like to enquire about your services.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-glow transition-transform hover:-translate-y-1 hover:bg-[#1EBE57]"
        style={{ height: 56, width: 56 }}
      >
        <MessageCircle className="h-6 w-6" />
      </a>
    </div>
  );
}
