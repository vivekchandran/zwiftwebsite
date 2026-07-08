import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/home/cta-section";
import { BlogGrid } from "./blog-grid";

export const metadata: Metadata = {
  title: "Blog — Networking, Security & Infrastructure Insights",
  description:
    "Insights on enterprise networking, CCTV surveillance, cybersecurity, physical security, smart buildings and infrastructure from the Zwift Solutions engineering team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Engineering Perspectives on Infrastructure"
        description="Practical, vendor-neutral perspectives from the engineers who design and deploy these systems every day."
        breadcrumb="Blog"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container">
          <BlogGrid />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
