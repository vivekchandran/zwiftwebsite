import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { FloatingWidgets } from "@/components/layout/floating-widgets";
import { SiteSurveyProvider } from "@/components/site-survey-context";
import { siteConfig } from "@/lib/site-config";
import { organizationSchema } from "@/lib/schema";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | Enterprise Security & Networking Infrastructure`,
    template: `%s | ${siteConfig.shortName}`,
  },
  description: siteConfig.description,
  keywords: [
    "Enterprise Networking Kerala",
    "CCTV Installation Kerala",
    "Networking Company Kochi",
    "Saudi Arabia Networking Solutions",
    "Security Systems",
    "Access Control",
    "Structured Cabling",
    "Fiber Optics",
    "Smart Surveillance",
    "Enterprise WiFi",
  ],
  authors: [{ name: siteConfig.name }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: `${siteConfig.name} | Enterprise Security & Networking Infrastructure`,
    description: siteConfig.description,
    siteName: siteConfig.shortName,
    images: [{ url: "/images/og-cover.svg", width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Enterprise Security & Networking Infrastructure`,
    description: siteConfig.description,
    images: ["/images/og-cover.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className={`${spaceGrotesk.variable} ${inter.variable} font-sans antialiased`}>
        <ThemeProvider>
          <SiteSurveyProvider>
            <AnnouncementBar />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <FloatingWidgets />
          </SiteSurveyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
