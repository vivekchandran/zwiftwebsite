import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, PhoneCall } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "./contact-form";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us — Request an Enterprise Consultation",
  description:
    "Request a consultation with Zwift Solutions for surveillance, networking or physical security infrastructure. Offices in Trivandrum, Kochi, Bangalore and Saudi Arabia.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Enterprise Consultation"
        title="Tell us about your project. We'll take it from there."
        description="Share a few details about your site and requirements — our engineering team will respond with next steps, usually within one business day."
        breadcrumb="Contact"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container grid gap-12 lg:grid-cols-5">
          <div className="rounded-xl2 border border-primary-100 bg-surface p-8 shadow-card lg:col-span-3 dark:border-white/10 dark:bg-white/[0.03] sm:p-10">
            <ContactForm />
          </div>

          <aside className="space-y-6 lg:col-span-2">
            <div className="rounded-xl2 border border-primary-100 bg-primary p-8 text-white shadow-card">
              <h3 className="font-heading text-lg font-semibold">Direct Contact</h3>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-center gap-3">
                  <PhoneCall className="h-4 w-4 text-highlight" />
                  <a href={`tel:${siteConfig.phoneHref}`} className="hover:text-highlight">{siteConfig.phone}</a>
                </li>
                <li className="flex items-center gap-3">
                  <MessageCircle className="h-4 w-4 text-highlight" />
                  <a
                    href={buildWhatsAppLink("Hello Zwift Solutions, I would like to enquire about your services.")}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-highlight"
                  >
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-highlight" />
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-highlight">{siteConfig.email}</a>
                </li>
              </ul>
              <div className="mt-6 rounded-lg border border-white/10 p-4 text-xs text-primary-300">
                <p className="font-medium text-primary-100">Business Hours</p>
                <p className="mt-1">{siteConfig.businessHours.weekdays}</p>
                <p className="mt-1 text-highlight">{siteConfig.businessHours.support}</p>
              </div>
            </div>

            <div className="rounded-xl2 border border-primary-100 bg-surface p-8 shadow-card dark:border-white/10 dark:bg-white/[0.03]">
              <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">
                Our Offices
              </h3>
              <ul className="mt-5 space-y-4">
                {siteConfig.locations.map((loc) => (
                  <li key={loc.city} className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <p className="text-sm font-semibold text-primary dark:text-white">
                        {loc.city}, {loc.country} {loc.isHQ && <span className="text-xs font-normal text-accent">(HQ)</span>}
                      </p>
                      <p className="text-xs text-primary-400">{loc.address}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="overflow-hidden rounded-xl2 border border-primary-100 shadow-card dark:border-white/10">
              <iframe
                title="Zwift Solutions headquarters location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(siteConfig.locations[0].address)}&z=13&output=embed`}
                className="h-64 w-full"
                loading="lazy"
              />
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
