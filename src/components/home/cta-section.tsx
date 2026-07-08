"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteSurveyTrigger } from "@/components/site-survey-trigger";
import { NetworkMesh } from "@/components/home/network-mesh";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden bg-primary py-24">
      <div className="absolute inset-0 opacity-40">
        <NetworkMesh className="h-full w-full" />
      </div>
      <div className="absolute inset-0 bg-radial-fade" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container relative flex flex-col items-center text-center"
      >
        <h2 className="max-w-3xl font-heading text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
          Let&apos;s Build a Smarter, Safer Future Together.
        </h2>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-primary-300">
          Speak with our engineering team about your site, your risks and your growth plans —
          no obligation, just a clear technical assessment.
        </p>
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <SiteSurveyTrigger variant="primary" size="lg">
            Schedule Site Visit
          </SiteSurveyTrigger>
          <Button href="/contact" variant="secondary" size="lg" className="bg-white text-primary hover:bg-primary-50">
            Request Quote
          </Button>
          <Button
            href={buildWhatsAppLink("Hello Zwift Solutions, I would like to enquire about your services.")}
            external
            variant="whatsapp"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Us
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
