"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input, Label, Select } from "@/components/ui/form-field";
import { buildSiteSurveyMessage, buildWhatsAppLink } from "@/lib/whatsapp";

const businessTypes = [
  "Corporate Office",
  "Healthcare Facility",
  "Educational Institution",
  "Manufacturing Unit",
  "Retail Outlet",
  "Hospitality",
  "Warehouse",
  "Residential Community",
  "Government Office",
  "Financial Institution",
  "Other",
];

export function SiteSurveyModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [form, setForm] = useState({
    name: "",
    location: "",
    date: "",
    time: "",
    businessType: businessTypes[0],
  });

  const update = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
    setForm((prev) => ({ ...prev, [key]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = buildSiteSurveyMessage(form);
    window.open(buildWhatsAppLink(message), "_blank", "noopener,noreferrer");
    onClose();
    setForm({ name: "", location: "", date: "", time: "", businessType: businessTypes[0] });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            className="absolute inset-0 bg-primary-900/70 backdrop-blur-sm"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="relative z-10 w-full max-w-lg rounded-2xl border border-primary-100 bg-white p-8 shadow-card-hover dark:border-white/10 dark:bg-primary-800"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-5 top-5 text-primary-300 hover:text-accent"
            >
              <X className="h-5 w-5" />
            </button>
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">Free Consultation</p>
            <h3 className="mt-2 font-heading text-2xl font-semibold text-primary dark:text-white">
              Book a Site Survey
            </h3>
            <p className="mt-2 text-sm text-primary-400 dark:text-primary-300">
              Tell us a little about your site and preferred time — we&apos;ll confirm the visit over WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <Label htmlFor="survey-name" required>Full Name</Label>
                <Input id="survey-name" required value={form.name} onChange={update("name")} placeholder="Your name" />
              </div>
              <div>
                <Label htmlFor="survey-location" required>Location / Site Address</Label>
                <Input
                  id="survey-location"
                  required
                  value={form.location}
                  onChange={update("location")}
                  placeholder="City, area or full address"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="survey-date" required>Preferred Date</Label>
                  <Input id="survey-date" type="date" required value={form.date} onChange={update("date")} />
                </div>
                <div>
                  <Label htmlFor="survey-time" required>Preferred Time</Label>
                  <Input id="survey-time" type="time" required value={form.time} onChange={update("time")} />
                </div>
              </div>
              <div>
                <Label htmlFor="survey-business-type" required>Business Type</Label>
                <Select id="survey-business-type" value={form.businessType} onChange={update("businessType")}>
                  {businessTypes.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </Select>
              </div>
              <Button type="submit" variant="whatsapp" className="w-full">
                Send via WhatsApp
              </Button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
