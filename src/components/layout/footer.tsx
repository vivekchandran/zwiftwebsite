"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { Linkedin, Mail, MapPin, MessageCircle, PhoneCall, Send } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { solutions } from "@/data/solutions";

const quickLinks = [
  { label: "About Us", href: "/about" },
  { label: "Solutions", href: "/solutions" },
  { label: "Industries", href: "/industries" },
  { label: "Projects", href: "/projects" },
  { label: "Careers", href: "/careers" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  return (
    <footer className="border-t border-primary-100 bg-primary text-primary-100 dark:border-white/10">
      <div className="container grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-2">
          <Image src="/images/logo-light.svg" alt={siteConfig.name} width={200} height={40} className="h-9 w-auto" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-300">
            {siteConfig.description}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-primary-200 transition-colors hover:border-highlight hover:text-highlight"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={buildWhatsAppLink("Hello Zwift Solutions, I would like to enquire about your services.")}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-primary-200 transition-colors hover:border-highlight hover:text-highlight"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Office Locations
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-primary-300">
            {siteConfig.locations.map((loc) => (
              <li key={loc.city} className="flex gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-highlight" />
                <span>
                  <span className="block font-medium text-primary-100">
                    {loc.city}, {loc.country}
                  </span>
                  {loc.isHQ && <span className="text-xs text-highlight">Headquarters</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Quick Links
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-primary-300">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-highlight">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Popular Solutions
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-primary-300">
            {solutions.slice(0, 4).map((s) => (
              <li key={s.slug}>
                <Link href={`/solutions#${s.slug}`} className="transition-colors hover:text-highlight">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
            Contact
          </h3>
          <ul className="mt-5 space-y-4 text-sm text-primary-300">
            <li className="flex items-center gap-2">
              <PhoneCall className="h-4 w-4 text-highlight" />
              <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-highlight">
                {siteConfig.phone}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-highlight" />
              <a href={`mailto:${siteConfig.email}`} className="hover:text-highlight">
                {siteConfig.email}
              </a>
            </li>
          </ul>
          <div className="mt-5 rounded-lg border border-white/10 p-3 text-xs text-primary-300">
            <p className="font-medium text-primary-100">Business Hours</p>
            <p className="mt-1">{siteConfig.businessHours.weekdays}</p>
            <p className="mt-1 text-highlight">{siteConfig.businessHours.support}</p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubscribed(true);
              setEmail("");
            }}
            className="mt-6"
          >
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Newsletter
            </h3>
            <div className="mt-3 flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-primary-400 outline-none focus:border-highlight"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-colors hover:bg-secondary"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
            {subscribed && <p className="mt-2 text-xs text-highlight">Thanks — you&apos;re subscribed.</p>}
          </form>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-primary-400 sm:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-highlight">Privacy Policy</Link>
            <Link href="/contact" className="hover:text-highlight">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
