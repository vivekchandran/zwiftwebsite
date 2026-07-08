import type { Metadata } from "next";
import { PageHero } from "@/components/layout/page-hero";
import { CtaSection } from "@/components/home/cta-section";
import { GalleryGrid } from "./gallery-grid";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A look inside Zwift Solutions' network operations, structured cabling, surveillance deployments and field engineering work across India and Saudi Arabia.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Infrastructure in the Field"
        description="A closer look at the network rooms, cabling, cameras and teams behind our projects."
        breadcrumb="Gallery"
      />

      <section className="bg-white py-24 dark:bg-primary-900">
        <div className="container">
          <GalleryGrid />
        </div>
      </section>

      <CtaSection />
    </>
  );
}
