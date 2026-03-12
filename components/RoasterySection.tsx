"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "./ui/Button";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";
import { Flame, Gauge, Wind } from "lucide-react";

export default function RoasterySection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);

  const process = [
    {
      icon: Flame,
      label: t.roastery.processRoastedLabel,
      desc: t.roastery.processRoastedDesc,
    },
    {
      icon: Gauge,
      label: t.roastery.processPrecisionLabel,
      desc: t.roastery.processPrecisionDesc,
    },
    {
      icon: Wind,
      label: t.roastery.processShippedLabel,
      desc: t.roastery.processShippedDesc,
    },
  ];

  return (
    <section
      ref={containerRef}
      id="roastery"
      className="relative min-h-screen w-full bg-[#fdfbf7] overflow-hidden"
    >
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-[#f5e6d3] via-transparent to-[#f5e6d3]/50" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8 order-2 lg:order-1"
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
                  {t.roastery.label}
                </span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.05] tracking-tight text-[#2b1810]">
                {t.roastery.title}
              </h2>
            </div>

            <div className="space-y-6 text-[#2b1810]/60 text-base md:text-lg leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                {t.roastery.p1}
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                {t.roastery.p2}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="flex flex-col divide-y divide-[#2b1810]/10"
            >
              {process.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
                >
                  <div className="w-8 h-8 rounded-full border border-[#8B4513]/25 flex items-center justify-center shrink-0">
                    <item.icon className="w-3.5 h-3.5 text-[#8B4513]" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-[#2b1810]">
                      {item.label}
                    </div>
                    <div className="text-xs text-[#2b1810]/50">{item.desc}</div>
                  </div>
                  <span className="text-xs font-mono text-[#2b1810]/20 tabular-nums">0{i + 1}</span>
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
                {t.roastery.cta}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#2b1810]/20">
              <motion.div style={{ y: imageY }} className="absolute w-full h-[125%] top-0 left-0">
                <Image
                  src="/roost.jpg"
                  alt={t.roastery.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
              <div className="absolute inset-0 bg-linear-to-t from-[#fdfbf7]/20 to-transparent" />
            </div>

            <div className="absolute -top-4 -right-4 w-40 h-40 rounded-2xl -z-10 bg-[#8B4513]/10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
