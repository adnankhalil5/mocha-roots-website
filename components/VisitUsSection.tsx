"use client";

import { Button } from "./ui/Button";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";

export default function VisitUsSection() {
  const { t } = useLanguage();

  const details = [
    { label: "Location", value: "Dubai Fountain Promenade\nDowntown Dubai, UAE" },
    { label: t.visit.hoursLabel, value: "Daily  8:00 AM – 11:00 PM" },
    { label: t.visit.contactLabel, value: "+971 509 336 053" },
    { label: t.visit.emailLabel, value: "qusai@mokharoots.ae" },
  ];

  return (
    <section id="visit" className="relative w-full bg-[#0e0905] overflow-hidden">
      {/* Top content area */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-16 md:pb-20">
        {/* Label + heading */}
        <div className="mb-14 md:mb-18">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3 mb-5"
          >
            <span className="w-8 h-px bg-gold/60" />
            <span className="text-[10px] md:text-[11px] font-medium tracking-[0.3em] uppercase text-gold/80">
              {t.visit.label}
            </span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[0.92] tracking-tight text-white"
          >
            {t.visit.headingStart}{" "}
            <span className="text-gold">{t.visit.headingHighlight}</span>
          </motion.h2>
        </div>

        {/* Horizontal rule info strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/10 border-y border-white/10 py-8 mb-10"
        >
          {details.map((d, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6 }}
              className="md:px-8 first:ps-0 last:pe-0"
            >
              <div className="text-[9px] uppercase tracking-[0.25em] text-gold/60 mb-2">{d.label}</div>
              <p className="text-white/75 text-sm leading-relaxed whitespace-pre-line">{d.value}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="flex items-center gap-6"
        >
          <Button
            className="bg-gold! text-[#0e0905]! hover:bg-gold-light! group"
            onClick={() =>
              window.open(
                "https://maps.google.com/?q=Dubai+Fountain+Promenade+Burj+Khalifa+Downtown+Dubai",
                "_blank"
              )
            }
          >
            {t.visit.cta}
            <ArrowUpRight className="w-4 h-4 ms-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#4ade80] animate-pulse" />
            <span className="text-white/50 text-sm">{t.visit.openNow}</span>
          </div>
        </motion.div>
      </div>

      {/* Full-bleed map — bottom half */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1, duration: 1 }}
        className="relative h-[380px] md:h-[460px] w-full overflow-hidden"
      >
        {/* Top fade from dark section */}
        <div className="absolute top-0 left-0 right-0 h-16 bg-linear-to-b from-[#0e0905] to-transparent z-10 pointer-events-none" />
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178653926922!2d55.27218771500953!3d25.197197983896188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1625641234567!5m2!1sen!2sae"
          width="100%"
          height="100%"
          style={{
            border: 0,
            filter: "grayscale(1) contrast(1.15) brightness(0.75) sepia(0.2)",
          }}
          allowFullScreen
          loading="lazy"
          className="absolute inset-0"
          title="Mokha Roots Location"
        />
        {/* Bottom fade */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-linear-to-t from-[#0e0905]/50 to-transparent z-10 pointer-events-none" />
      </motion.div>
    </section>
  );
}

