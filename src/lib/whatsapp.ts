import { siteConfig } from "./site-config";

export interface EnquiryDetails {
  name: string;
  company?: string;
  designation?: string;
  phone: string;
  whatsapp?: string;
  email: string;
  country: string;
  city: string;
  industry?: string;
  projectType?: string;
  locations?: string;
  budget?: string;
  timeline?: string;
  contactMethod?: string;
  message?: string;
}

function line(label: string, value?: string) {
  return value && value.trim().length > 0 ? `${label}: ${value}\n` : `${label}: —\n`;
}

export function buildEnquiryMessage(details: EnquiryDetails): string {
  return (
    `Hello Zwift Solutions,\n` +
    `I would like to enquire about your services.\n\n` +
    line("Name", details.name) +
    line("Company", details.company) +
    line("Designation", details.designation) +
    line("Phone", details.phone) +
    line("WhatsApp", details.whatsapp) +
    line("Email", details.email) +
    line("Country", details.country) +
    line("City", details.city) +
    line("Industry", details.industry) +
    line("Project Type", details.projectType) +
    line("Estimated Budget", details.budget) +
    line("Timeline", details.timeline) +
    line("Preferred Contact Method", details.contactMethod) +
    line("Project Details", details.message) +
    `\nLooking forward to hearing from you.`
  );
}

export function buildWhatsAppLink(message: string, number: string = siteConfig.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export interface SiteSurveyDetails {
  name: string;
  location: string;
  date: string;
  time: string;
  businessType: string;
}

export function buildSiteSurveyMessage(details: SiteSurveyDetails): string {
  return (
    `Hello Zwift Solutions,\n` +
    `I would like to book a free site survey.\n\n` +
    line("Name", details.name) +
    line("Location", details.location) +
    line("Preferred Date", details.date) +
    line("Preferred Time", details.time) +
    line("Business Type", details.businessType) +
    `\nPlease confirm a convenient time to visit.`
  );
}
