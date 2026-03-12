"use client";

import {
  Facebook,
  Instagram,
  Twitter,
  Mail,
  MapPin,
  Phone,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";
import { motion } from "framer-motion";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: Instagram,
      href: "https://instagram.com/mokharoots",
      label: "Instagram",
    },
    { icon: Twitter, href: "https://twitter.com/mokharoots", label: "Twitter" },
    {
      icon: Facebook,
      href: "https://facebook.com/mokharoots",
      label: "Facebook",
    },
  ];

  const quickLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#farms", label: t.nav.farms },
    { href: "#roastery", label: t.nav.roastery },
    { href: "#cafe", label: t.nav.cafe },
    { href: "#visit", label: t.nav.visit },
  ];

  return (
    <footer className="relative w-full bg-[#2b1810] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl bg-[#8B4513]/20" />
        <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full blur-3xl bg-[#C69C6D]/10" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 pt-20 md:pt-28 pb-10 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          <div className="lg:col-span-4 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="text-3xl font-bold tracking-tight text-[#C69C6D] mb-4">
                {t.footer.about}
              </h3>
              <p className="text-white/50 text-sm leading-relaxed max-w-sm">
                {t.hero.subtitle}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex gap-3"
            >
              {socialLinks.map((social, i) => (
                <Link
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 bg-white/5 text-white/70 hover:bg-[#C69C6D] hover:text-[#2b1810]"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </Link>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C69C6D] mb-6">
                {t.footer.links}
              </h4>
              <ul className="space-y-3">
                {quickLinks.map((link, i) => (
                  <li key={i}>
                    <Link
                      href={link.href}
                      className="text-sm transition-colors duration-300 text-white/50 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C69C6D] mb-6">
                {t.footer.contact}
              </h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin
                    size={16}
                    className="text-[#C69C6D] mt-0.5 flex-shrink-0"
                  />
                  <span className="text-sm text-white/50 whitespace-pre-line">
                    {t.visit.address}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail size={16} className="text-[#C69C6D] flex-shrink-0" />
                  <span className="text-sm text-white/50">
                    qusai@mokharoots.ae
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone size={16} className="text-[#C69C6D] flex-shrink-0" />
                  <span className="text-sm text-white/50">
                    +971 509336053
                  </span>
                </li>
              </ul>
            </motion.div>
          </div>

          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <h4 className="text-sm font-semibold uppercase tracking-wider text-[#C69C6D] mb-6">
                {t.footer.newsletter}
              </h4>
              <p className="text-sm mb-4 text-white/50">
                {t.footer.newsletterDescription}
              </p>
              <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
                <div className="relative">
                  <input
                    type="email"
                    placeholder={t.footer.emailPlaceholder}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-300 bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:border-[#C69C6D] focus:ring-1 focus:ring-[#C69C6D] outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full group px-4 py-3 rounded-xl bg-gradient-to-r from-[#C69C6D] to-[#B08658] text-[#2b1810] text-sm font-semibold flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-[#C69C6D]/25 transition-all duration-300"
                >
                  {t.footer.subscribe}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs border-t border-white/10 text-white/40">
          <p>
            © {currentYear} {t.footer.about}. {t.footer.rights}
          </p>
          <div className="flex gap-6">
            <Link
              href="#"
              className="transition-colors hover:text-white"
            >
              {t.footer.privacy}
            </Link>
            <Link
              href="#"
              className="transition-colors hover:text-white"
            >
              {t.footer.terms}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
