"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useEffect, useRef, useState } from "react";

export default function FarmsSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-15%"]);

  const stats = [
    { value: "2,600", unit: "m", label: t.farms.statsAltitude },
    { value: "100", unit: "%", label: t.farms.statsOrganic },
    { value: "500", unit: "+", label: t.farms.statsHeritage },
  ];

  return (
    <section
      ref={containerRef}
      id="farms"
      className="relative w-full bg-bg-primary overflow-hidden"
    >
      {/* Full-width top image strip — cinematic */}
      <div className="relative h-[55vh] md:h-[70vh] w-full overflow-hidden">
        <motion.div
          style={{ y: isDesktop ? "0%" : imageY }}
          className="absolute inset-[-15%_0_0_0] h-[130%] w-full"
        >
          <Image
            src="/2600.jpg"
            alt={t.farms.imageAlt}
            fill
            className="object-cover object-center md:object-[center_70%]"
            sizes="100vw"
            priority
          />
        </motion.div>
        {/* Dark gradient — bottom fade into content area */}
        <div className="absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-bg-primary md:to-transparent" />
        {/* Mobile: full-height fog (original) */}
        <div className="absolute inset-0 bg-linear-to-t from-bg-primary via-transparent to-transparent md:hidden" />
        {/* Desktop: short bottom fade only */}
        <div className="hidden md:block absolute bottom-0 left-0 right-0 h-[30%] bg-linear-to-t from-bg-primary to-transparent" />

        {/* Location badge floating on image */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="absolute bottom-8 start-8 md:start-16 flex items-center gap-3 px-5 py-3 rounded-full bg-black/40 border border-white/10"
        >
          <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          <span className="text-xs font-medium text-white tracking-wider">{t.farms.locationBadge}</span>
        </motion.div>
      </div>

      {/* Content section below the image */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-4 pb-24 md:pb-32">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-8"
        >
          <span className="w-8 h-px bg-accent/60" />
          <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-accent/80">
            {t.farms.label}
          </span>
        </motion.div>

        {/* Two-col: title left, stats right */}
        <div className="grid lg:grid-cols-[1fr_auto] gap-12 lg:gap-20 items-end mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[0.95] tracking-tight text-[#2b1810] max-w-2xl"
          >
            {t.farms.title}
          </motion.h2>

          {/* Stat stack — vertical */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap lg:flex-col gap-x-4 gap-y-6 sm:gap-8 lg:gap-0 lg:divide-y lg:divide-[#2b1810]/8"
          >
            {stats.map((s, i) => (
              <div key={i} className="lg:py-5 first:pt-0 last:pb-0 min-w-0 lg:min-w-[110px] flex-1 lg:flex-none">
                <div className="flex items-baseline gap-0.5 mb-1">
                  <span className="text-3xl sm:text-5xl md:text-6xl font-serif text-accent leading-none">{s.value}</span>
                  <span className="text-lg sm:text-2xl font-serif text-gold">{s.unit}</span>
                </div>
                <div className="text-[9px] uppercase tracking-[0.2em] text-[#2b1810]/45">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Body text + CTA row */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-end">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="text-[#2b1810]/55 text-base md:text-lg leading-relaxed"
          >
            {t.farms.p1}
          </motion.p>

          <div className="flex flex-col gap-6">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="text-[#2b1810]/55 text-base md:text-lg leading-relaxed"
            >
              {t.farms.p2}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
}

