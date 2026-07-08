import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/home/cta-section";
import { ProjectsGrid } from "./projects-grid";

export const metadata: Metadata = {
  title: "Projects & Case Studies",
  description:
    "Explore Zwift Solutions' portfolio of surveillance, networking and security infrastructure projects across corporate, residential, industrial, healthcare, education and retail sites in India and Saudi Arabia.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Work"
        title="Projects Delivered Across Every Sector We Serve"
        description="A selection of engagements — each grounded in a real site survey, a documented design, and a measurable outcome."
        breadcrumb="Projects"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container">
          <ProjectsGrid />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
