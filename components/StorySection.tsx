"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";

const milestones = [
  { year: "1450", label: "Mokha Port" },
  { year: "2,600m", label: "Haraz Highlands" },
  { year: "500+", label: "Years of Heritage" },
  { year: "Dubai", label: "Our Home Today" },
];

export default function StorySection() {
  const { t, locale } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.55, 0.45, 0.65]);

  return (
    <section
      ref={containerRef}
      id="story"
      className="relative w-full overflow-hidden bg-[#0e0905]"
    >
      {/* Full-bleed parallax image */}
      <div className="relative h-screen min-h-[700px]">
        <motion.div style={{ scale: imageScale }} className="absolute inset-0 origin-center">
          <Image
            src="/ourroots.jpg"
            alt={t.story.imageAlt}
            fill
            className="object-cover"
            sizes="100vw"
            priority
          />
        </motion.div>

        {/* Layered gradient overlays */}
        <motion.div
          style={{ opacity: overlayOpacity }}
          className="absolute inset-0 bg-linear-to-b from-[#0e0905]/70 via-[#0e0905]/30 to-[#0e0905]"
        />
        <div className="absolute inset-0 bg-linear-to-r from-[#0e0905]/60 via-transparent to-transparent" />

        {/* Top eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-12 start-8 md:start-16 lg:start-24 flex items-center gap-3"
        >
          <span className="w-8 h-px bg-gold/70" />
          <span className="text-[10px] md:text-[11px] font-medium tracking-[0.3em] uppercase text-gold/90">
            {t.story.label}
          </span>
        </motion.div>

        {/* Main content — bottom-left anchored */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 lg:px-24 pb-16">
          <div className="max-w-3xl">
            <motion.h2
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[0.95] tracking-tight text-white mb-8"
            >
              {t.story.title.split(".")[0]}.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="grid sm:grid-cols-2 gap-x-12 gap-y-4 text-white/60 text-sm md:text-base leading-relaxed"
            >
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Milestone ticker bar */}
      <div className="relative bg-[#0e0905] border-t border-white/8">
        <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/10">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="md:px-10 flex flex-col items-center"
              >
                <div className="text-3xl md:text-4xl font-serif text-gold mb-1">{m.year}</div>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">{m.label}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Story body text in a side panel */}
        <div className="border-t border-white/8">
          <div className="max-w-7xl mx-auto px-8 md:px-16 lg:px-24 py-14">
            <div className="grid md:grid-cols-3 gap-8 md:gap-16">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="md:col-span-1"
              >
                <div className="text-[10px] uppercase tracking-[0.25em] text-gold/70 mb-3">{locale === 'ar' ? 'القصة الكاملة —' : '— The Full Story'}</div>
                <p className="text-white/35 text-sm leading-relaxed">{t.story.p3}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.7 }}
                className="md:col-span-2 flex items-center"
              >
                <blockquote className="border-s-2 border-gold/50 ps-6">
                  <p className="text-white/70 text-lg md:text-xl font-serif leading-relaxed italic">
                    "Every bean we roast carries that origin in its soul — the ancient port, the volcanic soil, the mountain air."
                  </p>
                </blockquote>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
