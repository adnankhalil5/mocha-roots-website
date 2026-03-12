"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "./ui/Button";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";
import { Mountain, Leaf, Sun } from "lucide-react";

export default function FarmsSection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const stats = [
    { icon: Mountain, value: "2,600m", label: t.farms.statsAltitude },
    { icon: Leaf, value: "100%", label: t.farms.statsOrganic },
    { icon: Sun, value: "500+", label: t.farms.statsHeritage },
  ];

  return (
    <section
      ref={containerRef}
      id="farms"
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
                  src="/2600.jpg"
                  alt={t.farms.imageAlt}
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
              className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-8 py-4 rounded-2xl backdrop-blur-xl bg-white/90 shadow-xl shadow-black/5"
            >
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-[#8B4513] animate-pulse" />
                <span className="text-sm font-medium text-[#2B1810]">
                  {t.farms.locationBadge}
                </span>
              </div>
            </motion.div>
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
                  {t.farms.label}
                </span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.05] tracking-tight text-[#2b1810]">
                {t.farms.title}
              </h2>
            </div>

            <div className="space-y-6 text-[#2b1810]/60 text-base md:text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {t.farms.p1}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {t.farms.p2}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="grid grid-cols-3 gap-4"
            >
              {stats.map((stat, i) => (
                <div
                  key={i}
                  className="pt-5 border-t border-[#2b1810]/10"
                >
                  <div className="text-2xl md:text-3xl font-serif text-[#8B4513] mb-1">
                    {stat.value}
                  </div>
                  <div className="text-[10px] md:text-xs text-[#2b1810]/50 uppercase tracking-[0.15em]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <Button className="group">
                {t.farms.cta}
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
