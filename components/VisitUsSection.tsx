"use client";
import { Button } from "./ui/Button";
import { MapPin, Clock, Phone, Mail } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";
import Parallax from "./ui/Parallax";

export default function VisitUsSection() {
  const { t } = useLanguage();

  return (
    <section 
      id="visit"
      className="relative w-full py-12 md:py-24 px-6 md:px-12 bg-[var(--bg-primary)]"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-16">
        <div className="space-y-8">
          <motion.h2 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl md:text-6xl font-light mb-4 md:mb-8"
          >
            {t.visit.title}
          </motion.h2>
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="flex items-start gap-4">
              <MapPin className="text-[#8C6B4A] mt-1" />
              <div>
                <h3 className="text-xl font-medium mb-1">{t.visit.name}</h3>
                <p className="text-[var(--text-primary)]/80 whitespace-pre-line">{t.visit.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-[#8C6B4A] mt-1" />
              <div>
                <h3 className="text-xl font-medium mb-1">{t.visit.hoursLabel}</h3>
                <p className="text-[var(--text-primary)]/80">{t.visit.hours}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-[#8C6B4A] mt-1" />
              <div>
                <h3 className="text-xl font-medium mb-1">{t.visit.contactLabel}</h3>
                <p className="text-[var(--text-primary)]/80">+971 509336053</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#8C6B4A] mt-1" />
              <div>
                <h3 className="text-xl font-medium mb-1">{t.visit.emailLabel}</h3>
                <p className="text-[var(--text-primary)]/80">qusai@mokharoots.ae</p>
              </div>
            </div>
          </motion.div>

          <div className="pt-4">
            <Button 
              className="bg-[#8C6B4A] hover:bg-[#7A5C40] text-white"
              onClick={() => window.open('https://maps.google.com', '_blank')}
            >
              {t.visit.cta}
            </Button>
          </div>
        </div>

        <Parallax speed={-0.1} className="h-[50vh] w-full rounded-sm overflow-hidden bg-[var(--text-primary)]/5 relative">
          {/* Placeholder for Google Map */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178653926922!2d55.27218771500953!3d25.197197983896188!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0xff45e502e1ceb7e2!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1625641234567!5m2!1sen!2sae" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.8)' }} 
            allowFullScreen 
            loading="lazy"
            className="img-sharp"
          />
          <div className="absolute inset-0 pointer-events-none border-inner border-white/10" />
        </Parallax>
      </div>
    </section>
  );
}
