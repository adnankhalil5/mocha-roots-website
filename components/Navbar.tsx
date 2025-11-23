"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import ThemeToggle from "./ThemeToggle";
import { motion, AnimatePresence } from "framer-motion";
import { useScroll } from "./SmoothScroll";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { locale, toggleLocale, t } = useLanguage();
  const { theme } = useTheme();
  const { scroll } = useScroll();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "#story", label: t.nav.story },
    { href: "#farms", label: t.nav.farms },
    { href: "#roastery", label: t.nav.roastery },
    { href: "#cafe", label: t.nav.cafe },
    // Removed Shop link
    { href: "#visit", label: t.nav.visit },
  ];

  const handleScroll = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const target = document.getElementById(targetId);
    if (scroll && target) {
      scroll.scrollTo(target);
    } else if (target) {
       target.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  // Dynamic Styles based on Theme
  const isLight = theme === "light";
  const textColor = isLight ? "text-[#2B1810]/90" : "text-white/90";
  const hoverColor = "#C69C6D"; // Keep accent same or dark? Gold/Brown works for both.
  const borderColor = isLight ? "border-[#2B1810]/20" : "border-white/20";
  const hoverBg = isLight ? "hover:bg-[#2B1810]/10" : "hover:bg-white/10";
  // Gradient: Dark -> from-[#2B1810]/95, Light -> from-[#F5E6D3]/95 (matching bg-secondary)
  const bgGradient = isLight 
    ? "bg-gradient-to-b from-[#F5E6D3]/95 to-transparent" 
    : "bg-gradient-to-b from-[#2B1810]/95 to-transparent";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0 }}
        className={`fixed top-0 left-0 right-0 z-[100] flex items-center justify-between px-6 py-4 md:px-12 ${bgGradient} backdrop-blur-[2px] transition-all duration-700`}
      >
        <Link href="/" className="relative w-12 h-12 md:w-16 md:h-16" onClick={(e) => {
          e.preventDefault();
          if (scroll) scroll.scrollTo(0);
          else window.scrollTo({ top: 0, behavior: 'smooth' });
        }}>
          <motion.div
            key={isLight ? "light-logo" : "dark-logo"}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full h-full relative"
          >
          <Image
              src={isLight ? "/logodark.svg" : "/logoLight.svg"}
            alt="Mokha Roots"
            fill
            className="object-contain"
            priority
          />
          </motion.div>
        </Link>

        <div className={`hidden lg:flex items-center gap-8 font-medium text-sm tracking-widest uppercase ${textColor} absolute left-1/2 -translate-x-1/2`}>
          {links.map((link) => (
            <a 
              key={link.href} 
              href={link.href} 
              onClick={(e) => handleScroll(e, link.href)}
              className="hover:text-[#C69C6D] transition-colors relative group cursor-pointer"
            >
               {link.label}
               <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C69C6D] transition-all group-hover:w-full" />
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          
          <button
            onClick={toggleLocale}
            className={`hidden md:block px-4 py-2 border rounded-full transition-colors text-xs uppercase tracking-wider font-medium ${borderColor} ${hoverBg} ${textColor}`}
          >
            {locale === "en" ? "العربية" : "English"}
          </button>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 ${textColor} hover:text-[#C69C6D] transition-colors`}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed inset-0 z-[101] flex flex-col items-center justify-center lg:hidden ${
              isLight ? "bg-[#F5E6D3]/95" : "bg-[#2B1810]/95"
            } backdrop-blur-lg`}
          >
             {/* Close Button (duplicate for convenience/UX if user looks top right) */}
             <button 
              onClick={() => setIsOpen(false)}
              className={`absolute top-6 right-6 p-2 ${textColor} hover:text-[#C69C6D] transition-colors`}
            >
              <X size={24} />
            </button>

            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleScroll(e, link.href)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className={`text-2xl font-medium tracking-widest uppercase ${textColor} hover:text-[#C69C6D] transition-colors`}
                >
                  {link.label}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: links.length * 0.1 }}
                className="mt-8"
              >
                 <button
                  onClick={() => {
                    toggleLocale();
                    setIsOpen(false);
                  }}
                  className={`px-6 py-3 border rounded-full transition-colors text-sm uppercase tracking-wider font-medium ${borderColor} ${hoverBg} ${textColor}`}
                >
                  {locale === "en" ? "العربية" : "English"}
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
