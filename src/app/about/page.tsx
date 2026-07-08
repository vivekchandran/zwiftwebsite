import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { CtaSection } from "@/components/home/cta-section";
import {
  BadgeCheck,
  ClipboardList,
  Compass,
  HeartHandshake,
  Layers,
  Wrench,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Zwift Solutions is a technology infrastructure partner delivering intelligent surveillance, networking and physical security systems across India and Saudi Arabia since 2011.",
  alternates: { canonical: "/about" },
};

const process = [
  { icon: Compass, title: "Consultation", description: "We start by understanding your site, risk profile and operational needs — before proposing anything." },
  { icon: Layers, title: "Design", description: "Engineers translate requirements into a technical design: network topology, camera placement, cabling paths." },
  { icon: ClipboardList, title: "Implementation", description: "Certified teams deploy to specification, with documented testing at every stage of commissioning." },
  { icon: Wrench, title: "Maintenance", description: "Ongoing AMC support keeps systems running at full readiness, long after installation is complete." },
];

const values = [
  { icon: BadgeCheck, title: "Engineering Discipline", description: "Every recommendation is grounded in a site survey and technical assessment, not a standard package." },
  { icon: HeartHandshake, title: "Long-Term Partnership", description: "We measure success by how long clients stay with us, not by the size of a single invoice." },
];

const milestones = [
  { year: "2011", title: "Founded in Trivandrum", description: "Began as a specialist CCTV and networking integrator serving local businesses." },
  { year: "2015", title: "Kochi Office Opens", description: "Expanded operations to serve growing enterprise demand across central Kerala." },
  { year: "2018", title: "Bangalore Expansion", description: "Opened a dedicated office to serve corporate and technology park clients in Karnataka." },
  { year: "2021", title: "Saudi Arabia Office", description: "Established a regional presence to serve clients across the Kingdom." },
  { year: `${new Date().getFullYear()}`, title: "1500+ Projects Delivered", description: "Serving 700+ active business clients across four locations with 24×7 support." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Zwift Solutions"
        title="A technology infrastructure partner, not just an installer."
        description="For over a decade, we've designed, deployed and maintained the surveillance, networking and access control systems that businesses depend on every day."
        breadcrumb="About"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading align="left" eyebrow="Our Mission" title="Infrastructure that earns trust through reliability." />
            <p className="mt-6 text-base leading-relaxed text-primary-500 dark:text-primary-200">
              Zwift Solutions exists to remove the anxiety from mission-critical infrastructure
              decisions. Whether it&apos;s a hospital that cannot afford a network outage, a
              manufacturing plant that needs its perimeter secured, or a residential community
              expecting reliable visitor management — our role is to design systems that simply
              work, and keep working.
            </p>
            <p className="mt-4 text-base leading-relaxed text-primary-500 dark:text-primary-200">
              We do this by treating security and networking as one connected discipline. A
              camera is only as reliable as the network carrying its feed; a firewall is only
              as effective as the segmentation behind it. Our engineers design across these
              boundaries, not within silos.
            </p>
          </div>
          <div>
            <SectionHeading align="left" eyebrow="Our Approach" title="Consult. Design. Implement. Maintain." />
            <div className="mt-6 space-y-4">
              {process.map((step) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="flex gap-4 rounded-xl2 border border-primary-100 bg-surface p-5 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading font-semibold text-primary dark:text-white">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-primary-500 dark:text-primary-300">{step.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface py-24 dark:bg-primary-950">
        <div className="container">
          <SectionHeading eyebrow="Our Journey" title="Fifteen Years of Infrastructure Delivery" />
          <div className="relative mx-auto mt-14 max-w-3xl">
            <div className="absolute left-4 top-0 h-full w-px bg-primary-100 dark:bg-white/10 sm:left-1/2" />
            <div className="space-y-10">
              {milestones.map((m, i) => (
                <div key={m.year} className={`relative flex flex-col gap-2 pl-12 sm:w-1/2 sm:pl-0 sm:pr-12 ${i % 2 === 1 ? "sm:ml-auto sm:pl-12 sm:pr-0" : ""}`}>
                  <span className="absolute left-2 top-1 h-4 w-4 rounded-full border-4 border-accent bg-white dark:bg-primary-900 sm:left-auto sm:right-[-9px] sm:top-1" style={i % 2 === 1 ? { left: -9, right: "auto" } : {}} />
                  <span className="font-heading text-2xl font-bold text-accent">{m.year}</span>
                  <h3 className="font-heading font-semibold text-primary dark:text-white">{m.title}</h3>
                  <p className="text-sm text-primary-500 dark:text-primary-300">{m.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container grid gap-6 sm:grid-cols-2">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="rounded-xl2 border border-primary-100 bg-surface p-8 dark:border-white/10 dark:bg-white/[0.03]">
                <Icon className="h-8 w-8 text-accent" />
                <h3 className="mt-4 font-heading text-xl font-semibold text-primary dark:text-white">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-500 dark:text-primary-300">{v.description}</p>
              </div>
            );
          })}
        </div>
        <div className="container mt-10 flex justify-center">
          <Button href="/contact">Talk to Our Team</Button>
        </div>
      </section>

      <CtaSection />
    </>
  );
}
