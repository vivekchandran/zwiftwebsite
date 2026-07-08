"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input, Label, Select, Textarea } from "@/components/ui/form-field";
import {
  budgetOptions,
  contactMethodOptions,
  countries,
  enquirySchema,
  industryOptions,
  projectTypeOptions,
  timelineOptions,
} from "@/lib/enquiry-schema";
import { buildEnquiryMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const initialForm = {
  name: "",
  company: "",
  designation: "",
  email: "",
  phone: "",
  whatsapp: "",
  country: countries[0],
  city: "",
  industry: industryOptions[0],
  projectType: projectTypeOptions[0],
  locations: "",
  budget: budgetOptions[0],
  timeline: timelineOptions[0],
  contactMethod: contactMethodOptions[0],
  message: "",
  consent: false,
};

type FormState = typeof initialForm;

export function ContactForm() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const update = <K extends keyof FormState>(key: K) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const value = e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value;
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = enquirySchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((issue) => {
        fieldErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(result.data),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("success");
    } catch {
      setStatus("error");
    } finally {
      const message = buildEnquiryMessage(result.data);
      const link = buildWhatsAppLink(message);
      window.setTimeout(() => {
        window.location.href = link;
      }, 900);
    }
  };

  if (status === "success" || status === "error") {
    return (
      <div className="flex flex-col items-center gap-4 rounded-xl2 border border-primary-100 bg-surface p-12 text-center dark:border-white/10 dark:bg-white/[0.03]">
        <CheckCircle2 className="h-12 w-12 text-accent" />
        <h3 className="font-heading text-xl font-semibold text-primary dark:text-white">
          Thank you — your enquiry has been received.
        </h3>
        <p className="max-w-md text-sm text-primary-500 dark:text-primary-300">
          We&apos;re redirecting you to WhatsApp so you can send the same details directly to our team
          and get an immediate response.
        </p>
        <Loader2 className="h-5 w-5 animate-spin text-accent" />
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-10">
      <fieldset className="space-y-5">
        <legend className="font-heading text-lg font-semibold text-primary dark:text-white">
          Your Details
        </legend>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="name" required>Full Name</Label>
            <Input id="name" value={form.name} onChange={update("name")} placeholder="Your full name" />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <Label htmlFor="company">Company</Label>
            <Input id="company" value={form.company} onChange={update("company")} placeholder="Company name" />
          </div>
          <div>
            <Label htmlFor="designation">Designation</Label>
            <Input id="designation" value={form.designation} onChange={update("designation")} placeholder="Your role" />
          </div>
          <div>
            <Label htmlFor="email" required>Email</Label>
            <Input id="email" type="email" value={form.email} onChange={update("email")} placeholder="you@company.com" />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
          <div>
            <Label htmlFor="phone" required>Phone</Label>
            <Input id="phone" value={form.phone} onChange={update("phone")} placeholder="+91 98765 43210" />
            {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
          </div>
          <div>
            <Label htmlFor="whatsapp">WhatsApp Number</Label>
            <Input id="whatsapp" value={form.whatsapp} onChange={update("whatsapp")} placeholder="If different from phone" />
          </div>
          <div>
            <Label htmlFor="country" required>Country</Label>
            <Select id="country" value={form.country} onChange={update("country")}>
              {countries.map((c) => <option key={c} value={c}>{c}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="city" required>City</Label>
            <Input id="city" value={form.city} onChange={update("city")} placeholder="Your city" />
            {errors.city && <p className="mt-1 text-xs text-red-500">{errors.city}</p>}
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="font-heading text-lg font-semibold text-primary dark:text-white">
          Project Details
        </legend>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <Label htmlFor="industry">Industry</Label>
            <Select id="industry" value={form.industry} onChange={update("industry")}>
              {industryOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="projectType">Project Type</Label>
            <Select id="projectType" value={form.projectType} onChange={update("projectType")}>
              {projectTypeOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="locations">Number of Locations</Label>
            <Input id="locations" value={form.locations} onChange={update("locations")} placeholder="e.g. 1, 3, 10+" />
          </div>
          <div>
            <Label htmlFor="budget">Estimated Budget</Label>
            <Select id="budget" value={form.budget} onChange={update("budget")}>
              {budgetOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="timeline">Timeline</Label>
            <Select id="timeline" value={form.timeline} onChange={update("timeline")}>
              {timelineOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
          <div>
            <Label htmlFor="contactMethod">Preferred Contact Method</Label>
            <Select id="contactMethod" value={form.contactMethod} onChange={update("contactMethod")}>
              {contactMethodOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </Select>
          </div>
        </div>
        <div>
          <Label htmlFor="message">Message</Label>
          <Textarea
            id="message"
            rows={5}
            value={form.message}
            onChange={update("message")}
            placeholder="Tell us about your site, requirements or challenges"
          />
        </div>
      </fieldset>

      <label className="flex items-start gap-3 text-sm text-primary-500 dark:text-primary-300">
        <input
          type="checkbox"
          checked={form.consent}
          onChange={update("consent")}
          className="mt-1 h-4 w-4 rounded border-primary-200 text-accent focus:ring-accent"
        />
        I agree to be contacted by Zwift Solutions regarding my enquiry.
      </label>
      {errors.consent && <p className="text-xs text-red-500">{errors.consent}</p>}

      <Button type="submit" size="lg" disabled={status === "submitting"} className="w-full sm:w-auto">
        {status === "submitting" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        Request Consultation
      </Button>
    </form>
  );
}
