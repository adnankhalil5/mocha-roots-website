"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";
import { Coffee, UtensilsCrossed, Clock, MapPin } from "lucide-react";

export default function CafeDiningSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.08, 1]);

  const highlights = [
    { icon: Coffee, title: t.cafe.featureCoffee, desc: t.cafe.featureCoffeeDesc },
    { icon: UtensilsCrossed, title: t.cafe.featureCuisine, desc: t.cafe.featureCuisineDesc },
    { icon: Clock, title: t.cafe.featureOpenDaily, desc: t.cafe.featureOpenDailyDesc },
    { icon: MapPin, title: t.cafe.featureLocation, desc: t.cafe.featureLocationDesc },
  ];

  return (
    <section
      ref={containerRef}
      id="cafe"
      className="relative w-full bg-bg-secondary overflow-hidden py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 md:mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="w-8 h-px bg-accent/60" />
              <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-accent/80">
                {t.cafe.label}
              </span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl font-serif leading-[0.95] tracking-tight text-[#2b1810]"
            >
              {t.cafe.title}
            </motion.h2>
          </div>

        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 grid-rows-[auto] gap-3 md:gap-4">

          {/* Large image cell — spans 7 cols, 2 rows */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7 md:row-span-2 relative rounded-2xl overflow-hidden aspect-4/3 md:aspect-auto md:min-h-[460px]"
          >
            <motion.div style={{ scale: imageScale }} className="absolute inset-0 origin-center">
              <Image
                src="/cafescene.png"
                alt={t.cafe.imageAlt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 60vw"
                priority
              />
            </motion.div>
            <div className="absolute inset-0 bg-linear-to-t from-[#2b1810]/60 via-transparent to-transparent" />
            {/* Badge on image */}
            <div className="absolute bottom-6 start-6 flex items-center gap-3 px-4 py-2.5 rounded-full bg-black/40 border border-white/15">
              <div className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-xs font-medium text-white tracking-wide">{t.cafe.badgeCity} · {t.cafe.badgeStatus}</span>
            </div>
          </motion.div>

          {/* Description cell */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5 bg-[#2b1810] rounded-2xl p-6 md:p-8 flex flex-col justify-between"
          >
            <div>
              <p className="text-white/60 text-sm md:text-base leading-relaxed mb-4">{t.cafe.p1}</p>
              <p className="text-white/60 text-sm md:text-base leading-relaxed">{t.cafe.p2}</p>
            </div>
            <p className="text-gold text-sm md:text-base italic font-serif leading-relaxed mt-6 border-t border-white/10 pt-5">
              "{t.cafe.p3}"
            </p>
          </motion.div>

          {/* Feature pills grid — 4 small cards */}
          <div className="md:col-span-5 grid grid-cols-2 gap-3 md:gap-4">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * i + 0.2, duration: 0.6 }}
                className="bg-white/70 hover:bg-white transition-colors duration-300 rounded-2xl p-4 md:p-5 flex flex-col gap-3"
              >
                <div className="w-9 h-9 rounded-xl bg-bg-secondary flex items-center justify-center">
                  <h.icon className="w-4 h-4 text-accent" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-[#2b1810] mb-0.5">{h.title}</div>
                  <div className="text-[10px] text-[#2b1810]/50 leading-snug">{h.desc}</div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

