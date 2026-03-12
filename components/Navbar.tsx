"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "./SmoothScroll";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const { scroll } = useScroll();
  const currentYear = new Date().getFullYear();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#story", label: t.nav.story },
    { href: "#farms", label: t.nav.farms },
    { href: "#roastery", label: t.nav.roastery },
    { href: "#cafe", label: t.nav.cafe },
    { href: "#visit", label: t.nav.visit },
  ];

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const target = document.getElementById(targetId);
    if (scroll && target) {
      scroll.scrollTo(target);
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          scrolled
            ? "bg-white/90 shadow-lg shadow-black/5 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex items-center justify-between h-20">
            <Link
              href="/"
              className="relative w-12 h-12 md:w-14 md:h-14 group"
              onClick={(e) => {
                e.preventDefault();
                if (scroll) scroll.scrollTo(0);
                else window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full h-full relative transition-transform duration-300 group-hover:scale-110"
              >
                <Image
                  src={scrolled ? "/logodark.svg" : "/logoLight.svg"}
                  alt={t.nav.logoAlt}
                  fill
                  className="object-contain transition-opacity duration-300"
                  priority
                />
              </motion.div>
            </Link>

            <div className="hidden lg:flex items-center gap-10">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  className={`relative text-sm font-medium tracking-wider uppercase group cursor-pointer transition-colors duration-300 ${
                    scrolled
                      ? "text-[#2B1810]/70 hover:text-[#2B1810]"
                      : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-[#8B4513] to-[#C69C6D] transition-all duration-300 group-hover:w-full rounded-full" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={toggleLocale}
                className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full text-xs uppercase tracking-wider font-medium transition-all duration-300 border ${
                  scrolled
                    ? "bg-[#2B1810]/5 text-[#2B1810] hover:bg-[#2B1810] hover:text-white border-[#2B1810]/10"
                    : "bg-white/10 text-white hover:bg-white/20 border-white/20"
                }`}
              >
                {locale === "en" ? "ع" : "EN"}
              </button>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className={`lg:hidden p-3 rounded-xl transition-all duration-300 ${
                  scrolled
                    ? "text-[#2B1810] hover:bg-[#2B1810]/5"
                    : "text-white hover:bg-white/10"
                }`}
              >
                <AnimatePresence mode="wait">
                  {isOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={24} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={24} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[99] lg:hidden bg-[#fdfbf7]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, delay: 0.1 }}
              className="flex flex-col items-center justify-center min-h-screen px-8"
            >
              <div className="flex flex-col items-center gap-6">
                {links.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
                    className="text-3xl md:text-4xl font-semibold tracking-wide text-[#2B1810] hover:text-[#8B4513] transition-colors duration-300"
                  >
                    {link.label}
                  </motion.a>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + links.length * 0.05, duration: 0.5 }}
                  className="pt-8"
                >
                  <button
                    onClick={() => {
                      toggleLocale();
                      setIsOpen(false);
                    }}
                    className="px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 bg-[#2B1810] text-white hover:bg-[#3d2418]"
                  >
                    {locale === "en" ? "العربية" : "English"}
                  </button>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="absolute bottom-8 text-sm text-[#2B1810]/40"
              >
                {t.nav.mobileCopyright.replace("{year}", String(currentYear))}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
