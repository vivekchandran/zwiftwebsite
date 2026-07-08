"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const points = [
  "Consultation through to installation, monitoring and maintenance",
  "Certified engineers with manufacturer-backed training",
  "Long-term Annual Maintenance Contracts, not one-off jobs",
  "A customer-centric approach built around your operational uptime",
];

export function AboutSection() {
  return (
    <section className="bg-surface py-24 dark:bg-primary-950">
      <div className="container grid items-center gap-16 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <Badge>About Zwift Solutions</Badge>
          <h2 className="mt-5 font-heading text-3xl font-semibold leading-tight text-primary dark:text-white sm:text-4xl">
            An engineering-first partner for mission-critical infrastructure.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-primary-500 dark:text-primary-200">
            Zwift Solutions was founded on a simple premise: security and networking
            infrastructure should be engineered, not merely installed. Since {2011}, our
            teams in Trivandrum, Kochi, Bangalore and Saudi Arabia have designed and
            delivered surveillance, access control and enterprise networking systems for
            organisations that cannot afford downtime.
          </p>
          <p className="mt-4 text-base leading-relaxed text-primary-500 dark:text-primary-200">
            We work as a long-term technology partner — present at the design table,
            on-site during implementation, and on call long after commissioning. Our
            certified engineers and structured maintenance programmes are what keep
            client relationships running for a decade or more.
          </p>

          <ul className="mt-8 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-sm text-primary-600 dark:text-primary-200">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                {point}
              </li>
            ))}
          </ul>

          <Button href="/about" variant="outline" className="mt-8">
            Learn More About Us
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-xl2 border border-primary-100 bg-primary shadow-card-hover dark:border-white/10">
            <div className="absolute inset-0 bg-grid-pattern opacity-30" />
            <div className="relative grid grid-cols-2 gap-px bg-white/5 p-1">
              {[
                { label: "Certified Engineers", value: "60+" },
                { label: "Years of Operation", value: `${new Date().getFullYear() - 2011}+` },
                { label: "Active AMC Clients", value: "400+" },
                { label: "Countries Served", value: "2" },
              ].map((item) => (
                <div key={item.label} className="flex flex-col gap-2 bg-primary p-8">
                  <span className="font-heading text-3xl font-bold text-highlight">{item.value}</span>
                  <span className="text-xs text-primary-300">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-6 -z-10 h-40 w-40 rounded-full bg-accent/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}
