import type { Metadata } from "next";
import { Hero } from "@/components/home/hero";
import { TrustedByMarquee } from "@/components/home/trusted-by-marquee";
import { StatsSection } from "@/components/home/stats-section";
import { AboutSection } from "@/components/home/about-section";
import { SolutionsSection } from "@/components/home/solutions-section";
import { IndustriesSection } from "@/components/home/industries-section";
import { FeaturedProjectsSection } from "@/components/home/featured-projects-section";
import { WhyChooseSection } from "@/components/home/why-choose-section";
import { BrandsSection } from "@/components/home/brands-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { CoverageMapSection } from "@/components/home/coverage-map-section";
import { FaqSection } from "@/components/home/faq-section";
import { CtaSection } from "@/components/home/cta-section";
import { faqSchema, localBusinessSchema } from "@/lib/schema";
import { faqs } from "@/data/faqs";

export const metadata: Metadata = {
  title: "Enterprise Security & Networking Infrastructure in India & Saudi Arabia",
  description:
    "Zwift Solutions designs, deploys and maintains AI CCTV surveillance, enterprise networking, WiFi, structured cabling and access control systems for businesses across Trivandrum, Kochi, Bangalore and Saudi Arabia.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(faqs)) }}
      />
      <Hero />
      <TrustedByMarquee />
      <StatsSection />
      <AboutSection />
      <SolutionsSection />
      <IndustriesSection />
      <FeaturedProjectsSection />
      <WhyChooseSection />
      <BrandsSection />
      <TestimonialsSection />
      <CoverageMapSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
