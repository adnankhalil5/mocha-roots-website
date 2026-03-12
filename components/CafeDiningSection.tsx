"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "./ui/Button";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";
import { Coffee, UtensilsCrossed, Clock } from "lucide-react";

export default function CafeDiningSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const features = [
    { icon: Coffee, label: t.cafe.featureCoffee },
    { icon: UtensilsCrossed, label: t.cafe.featureCuisine },
    { icon: Clock, label: t.cafe.featureOpenDaily },
  ];

  return (
    <section
      ref={containerRef}
      id="cafe"
      className="relative min-h-screen w-full bg-[#f5e6d3] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#2b1810]/20">
              <motion.div style={{ y: imageY }} className="absolute w-full h-[125%] top-0 left-0">
                <Image
                  src="/cafescene.jpg"
                  alt={t.cafe.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
              <div className="absolute inset-0 bg-linear-to-t from-[#f5e6d3]/25 to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="absolute top-8 -right-4 md:-right-8 px-6 py-4 rounded-2xl backdrop-blur-xl bg-white/90 shadow-xl shadow-black/5"
            >
              <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-[#8B4513] to-[#C69C6D] bg-clip-text text-transparent">
                {t.cafe.badgeCity}
              </div>
              <div className="text-xs uppercase tracking-wider text-[#2B1810]/60">
                {t.cafe.badgeStatus}
              </div>
            </motion.div>

            <div className="absolute -bottom-6 -left-6 w-24 h-24 md:w-32 md:h-32 rounded-full -z-10 bg-[#C69C6D]/20" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="w-8 h-px bg-[#8B4513]/60" />
                <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-[#8B4513]/80">
                  {t.cafe.label}
                </span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.05] tracking-tight text-[#2b1810]">
                {t.cafe.title}
              </h2>
            </div>

            <div className="space-y-6 text-[#2b1810]/60 text-base md:text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {t.cafe.p1}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {t.cafe.p2}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.45, duration: 0.6 }}
                className="text-[#2b1810]/80 font-medium italic border-l-2 border-[#8B4513] pl-4"
              >
                {t.cafe.p3}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              {features.map((feature, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2"
                >
                  <feature.icon className="w-3.5 h-3.5 text-[#8B4513]/70" />
                  <span className="text-sm text-[#2b1810]/65 tracking-wide">{feature.label}</span>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <Button className="group">
                {t.cafe.ctaMenu}
              </Button>
              <Button
                variant="outline"
              >
                {t.cafe.ctaBook}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
