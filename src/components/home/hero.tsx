"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import { Camera, MessageCircle, ShieldCheck, Wifi } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteSurveyTrigger } from "@/components/site-survey-trigger";
import { NetworkMesh } from "@/components/home/network-mesh";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const floatIcons = [
  { icon: Camera, top: "18%", left: "10%", delay: 0 },
  { icon: Wifi, top: "68%", left: "14%", delay: 0.6 },
  { icon: ShieldCheck, top: "24%", left: "86%", delay: 1.2 },
  { icon: Camera, top: "72%", left: "88%", delay: 1.8 },
];

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const transform = useMotionTemplate`translate3d(${sx}px, ${sy}px, 0)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mx.set(px * 26);
    my.set(py * 26);
  };

  return (
    <section
      ref={ref}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden bg-primary"
    >
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />
      <div className="absolute inset-0 bg-radial-fade" />
      <motion.div className="absolute inset-0" style={{ transform }}>
        <NetworkMesh className="h-full w-full opacity-70" />
      </motion.div>

      {floatIcons.map(({ icon: Icon, top, left, delay }, i) => (
        <motion.div
          key={i}
          className="absolute hidden h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-highlight backdrop-blur-md sm:flex"
          style={{ top, left }}
          animate={{ y: [0, -16, 0] }}
          transition={{ duration: 6, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <Icon className="h-6 w-6" />
        </motion.div>
      ))}

      <div className="container relative flex min-h-[92vh] flex-col items-center justify-center py-32 text-center sm:min-h-[86vh]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full border border-highlight/30 bg-highlight/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-highlight"
        >
          Technology Infrastructure Partner · India &amp; Saudi Arabia
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mt-8 max-w-4xl font-heading text-4xl font-semibold leading-[1.08] text-balance text-white sm:text-5xl lg:text-6xl"
        >
          Building Intelligent Security &amp; Enterprise Networking Infrastructure.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22 }}
          className="mt-6 max-w-2xl text-base leading-relaxed text-primary-200 sm:text-lg"
        >
          Trusted by businesses across India and Saudi Arabia to design, deploy and maintain
          modern surveillance, networking and physical security solutions.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        >
          <Button href="/contact" size="lg">
            Book Free Consultation
          </Button>
          <SiteSurveyTrigger
            variant="outline"
            size="lg"
            className="border-white/20 text-white hover:border-highlight hover:text-highlight"
          >
            Request Site Survey
          </SiteSurveyTrigger>
          <Button
            href={buildWhatsAppLink("Hello Zwift Solutions, I would like to talk to an expert about my project.")}
            external
            variant="whatsapp"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" />
            Talk to an Expert
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
