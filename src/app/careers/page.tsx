import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/home/cta-section";
import { jobOpenings } from "@/data/misc";
import { siteConfig } from "@/lib/site-config";
import { GraduationCap, HeartHandshake, TrendingUp, Users } from "lucide-react";
import { MapPin, Briefcase } from "lucide-react";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Join Zwift Solutions' engineering team delivering enterprise networking and security infrastructure across India and Saudi Arabia.",
  alternates: { canonical: "/careers" },
};

const perks = [
  { icon: GraduationCap, title: "Manufacturer Certifications", description: "Structured training and certification pathways with our technology partners." },
  { icon: TrendingUp, title: "Real Career Growth", description: "Engineers move into project leadership and pre-sales roles as they grow with us." },
  { icon: Users, title: "Experienced Teams", description: "Work alongside engineers who've delivered some of the region's largest infrastructure projects." },
  { icon: HeartHandshake, title: "Long-Term Stability", description: "We're an established company with fifteen years of continuous operation." },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build your career on infrastructure that matters."
        description="We're always looking for certified engineers and project professionals who take reliability seriously."
        breadcrumb="Careers"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk) => {
            const Icon = perk.icon;
            return (
              <div key={perk.title} className="rounded-xl2 border border-primary-100 bg-surface p-6 dark:border-white/10 dark:bg-white/[0.03]">
                <Icon className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-heading text-lg font-semibold text-primary dark:text-white">{perk.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-300">{perk.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-surface py-24 dark:bg-primary-950">
        <div className="container">
          <SectionHeading eyebrow="Current Openings" title="Open Positions" />
          <div className="mx-auto mt-14 max-w-4xl space-y-4">
            {jobOpenings.map((job) => (
              <div
                key={job.title}
                className="flex flex-col justify-between gap-4 rounded-xl2 border border-primary-100 bg-white p-6 shadow-card sm:flex-row sm:items-center dark:border-white/10 dark:bg-white/[0.03]"
              >
                <div>
                  <h3 className="font-heading text-lg font-semibold text-primary dark:text-white">{job.title}</h3>
                  <p className="mt-1 text-sm text-primary-500 dark:text-primary-300">{job.description}</p>
                  <div className="mt-3 flex flex-wrap gap-4 text-xs text-primary-400">
                    <span className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5" />{job.department}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />{job.location}</span>
                    <span>{job.type}</span>
                  </div>
                </div>
                <Button
                  href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(`Application: ${job.title}`)}`}
                  external
                  variant="outline"
                  size="sm"
                  className="shrink-0"
                >
                  Apply Now
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
