import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  company: z.string().optional().default(""),
  designation: z.string().optional().default(""),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(7, "Please enter a valid phone number"),
  whatsapp: z.string().optional().default(""),
  country: z.string().min(1, "Please select a country"),
  city: z.string().min(1, "Please enter your city"),
  industry: z.string().optional().default(""),
  projectType: z.string().optional().default(""),
  locations: z.string().optional().default(""),
  budget: z.string().optional().default(""),
  timeline: z.string().optional().default(""),
  contactMethod: z.string().optional().default(""),
  message: z.string().optional().default(""),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please confirm you agree to be contacted" }),
  }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export const countries = ["India", "Saudi Arabia", "United Arab Emirates", "Qatar", "Other"];

export const industryOptions = [
  "Corporate",
  "Healthcare",
  "Education",
  "Manufacturing",
  "Retail",
  "Hospitality",
  "Warehousing & Logistics",
  "Residential",
  "Government",
  "Financial Institutions",
  "Other",
];

export const projectTypeOptions = [
  "New Installation",
  "System Upgrade",
  "Annual Maintenance Contract",
  "Network Audit / Security Consultation",
  "Multi-Location Rollout",
  "Other",
];

export const budgetOptions = [
  "Under ₹5 Lakhs",
  "₹5 – 15 Lakhs",
  "₹15 – 50 Lakhs",
  "₹50 Lakhs – 1 Crore",
  "Above ₹1 Crore",
  "Prefer to discuss",
];

export const timelineOptions = [
  "Immediate (within 2 weeks)",
  "Within 1 month",
  "1 – 3 months",
  "3 – 6 months",
  "Planning stage",
];

export const contactMethodOptions = ["Phone Call", "WhatsApp", "Email", "Site Visit"];
