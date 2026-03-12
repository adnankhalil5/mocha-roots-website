"use client";

import { Button } from "./ui/Button";
import { MapPin, Clock, Phone, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";

export default function VisitUsSection() {
  const { t } = useLanguage();

  const contactInfo = [
    {
      icon: MapPin,
      title: t.visit.name,
      detail: t.visit.address,
    },
    {
      icon: Clock,
      title: t.visit.hoursLabel,
      detail: t.visit.hours,
    },
    {
      icon: Phone,
      title: t.visit.contactLabel,
      detail: "+971 509336053",
    },
    {
      icon: Mail,
      title: t.visit.emailLabel,
      detail: "qusai@mokharoots.ae",
    },
  ];

  return (
    <section id="visit" className="relative w-full py-24 md:py-32 bg-[#fdfbf7] overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full pointer-events-none bg-[#f5e6d3]/30" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-10"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-3 mb-5"
              >
                <span className="w-8 h-px bg-[#8B4513]/60" />
                <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-[#8B4513]/80">
                  {t.visit.title}
                </span>
              </motion.div>
              <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.05] tracking-tight text-[#2b1810]">
                {t.visit.headingStart}{" "}
                <span className="text-[#8B4513]">
                  {t.visit.headingHighlight}
                </span>
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i, duration: 0.6 }}
                  className="p-5 rounded-2xl border border-[#2b1810]/10 bg-white/60 hover:bg-white/90 transition-colors duration-300"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <item.icon className="w-4 h-4 text-[#8B4513]" />
                    <h3 className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#8B4513]/70">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm text-[#2b1810]/70 whitespace-pre-line leading-relaxed">
                    {item.detail}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <Button
                className="group"
                onClick={() =>
                  window.open(
                    "https://maps.google.com/?q=Dubai+Fountain+Promenade+Burj+Khalifa+Downtown+Dubai",
                    "_blank"
                  )
                }
              >
                {t.visit.cta}
                <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative h-[400px] md:h-[500px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden shadow-2xl shadow-[#2b1810]/20">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178653926922!2d55.27218771500953!3d25.197197983896188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1625641234567!5m2!1sen!2sae"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "grayscale(0.3) contrast(1.1)",
                }}
                allowFullScreen
                loading="lazy"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 pointer-events-none border-2 border-[#2b1810]/10 rounded-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-4 -left-4 px-6 py-3 rounded-2xl backdrop-blur-xl bg-white/90 shadow-xl shadow-black/10"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-[#8B4513] animate-pulse" />
                <span className="text-sm font-medium text-[#2B1810]">
                  {t.visit.openNow}
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
