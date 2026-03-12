"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import { useRef } from "react";

export default function StorySection() {
  const { t } = useLanguage();
  const containerRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);

  return (
    <section
      ref={containerRef}
      id="story"
      className="relative min-h-screen w-full bg-[#fdfbf7] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-24 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div style={{ y: textY }} className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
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
                    {t.story.label}
                  </span>
                </motion.div>
                <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif leading-[1.05] tracking-tight text-[#2b1810]">
                  {t.story.title.split(" ")[0]}{" "}
                  <span className="text-[#8B4513]">
                    {t.story.title.split(" ").slice(1).join(" ")}
                  </span>
                </h2>
              </div>

              <div className="space-y-6 text-[#2b1810]/60 text-base md:text-lg leading-relaxed">
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3, duration: 0.6 }}
                >
                  {t.story.p1}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  {t.story.p2}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                >
                  {t.story.p3}
                </motion.p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 lg:order-2 relative"
          >
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl shadow-[#2b1810]/20">
              <motion.div style={{ y: imageY }} className="absolute w-full h-[125%] top-0 left-0">
                <Image
                  src="/ourroots.jpg"
                  alt={t.story.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </motion.div>
              <div className="absolute inset-0 bg-linear-to-t from-[#2b1810]/15 to-transparent" />
            </div>

            <div className="absolute inset-0 -translate-x-3 translate-y-3 border border-[#8B4513]/15 rounded-3xl -z-10" />
          </motion.div>
        </div>
      </div>

      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none bg-[#8B4513]/5" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 rounded-full blur-3xl pointer-events-none bg-[#C69C6D]/5" />
    </section>
  );
}
