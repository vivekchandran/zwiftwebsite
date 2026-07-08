import { siteConfig } from "./site-config";

const hq = siteConfig.locations[0];

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  logo: `${siteConfig.url}/images/logo.svg`,
  description: siteConfig.description,
  foundingDate: String(siteConfig.founded),
  sameAs: [siteConfig.social.linkedin],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: siteConfig.phoneHref,
      contactType: "sales",
      areaServed: ["IN", "SA"],
      availableLanguage: ["English", "Malayalam", "Arabic"],
    },
  ],
  address: siteConfig.locations.map((loc) => ({
    "@type": "PostalAddress",
    addressLocality: loc.city,
    addressCountry: loc.countryCode,
    streetAddress: loc.address,
  })),
};

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: siteConfig.name,
    image: `${siteConfig.url}/images/logo.svg`,
    url: siteConfig.url,
    telephone: siteConfig.phoneHref,
    email: siteConfig.email,
    priceRange: "$$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: hq.address,
      addressLocality: hq.city,
      addressCountry: hq.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hq.lat,
      longitude: hq.lng,
    },
    areaServed: siteConfig.locations.map((l) => l.city),
    sameAs: [siteConfig.social.linkedin],
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.url}`,
    })),
  };
}
