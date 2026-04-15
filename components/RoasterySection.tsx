"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";

export default function RoasterySection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageX = useTransform(scrollYProgress, [0, 1], ["3%", "-3%"]);

  return (
    <section
      ref={containerRef}
      id="roastery"
      className="relative w-full bg-[#100a06] overflow-hidden"
    >
      {/* Header area */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-24 md:pt-32 pb-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="w-8 h-px bg-gold/60" />
              <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-gold/80">
                {t.roastery.label}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[0.95] tracking-tight text-white max-w-xl"
            >
              {t.roastery.title}
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="md:max-w-xs"
          >
            <p className="text-white/45 text-base md:text-lg leading-relaxed">{t.roastery.p1}</p>
          </motion.div>
        </div>
      </div>

      {/* Full-bleed image panel */}
      <div className="relative h-[50vh] md:h-[65vh] overflow-hidden">
        <motion.div style={{ x: imageX }} className="absolute inset-[-3%_0] w-[106%] h-full">
          <Image
            src="/roots.png"
            alt={t.roastery.imageAlt}
            fill
            className="object-cover"
            sizes="100vw"
          />
        </motion.div>
        {/* Vignette */}
        <div className="absolute inset-0 bg-linear-to-r from-[#100a06]/60 via-transparent to-[#100a06]/40" />
        <div className="absolute inset-0 bg-linear-to-b from-[#100a06]/30 via-transparent to-[#100a06]" />

        {/* Centered bottom text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-xl text-center px-6"
        >
          <p className="text-white/80 text-sm md:text-base lg:text-lg leading-relaxed">{t.roastery.p2}</p>
        </motion.div>
      </div>

    </section>
  );
}

