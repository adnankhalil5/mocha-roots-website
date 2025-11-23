"use client";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import {
  motion,
  useScroll as useFramerScroll,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUp } from "lucide-react";
import { Button } from "./ui/Button";
import { useScroll as useLenisScroll } from "./SmoothScroll";
import { useLanguage } from "./LanguageProvider";
import { useTheme } from "./ThemeProvider";
import Parallax from "./ui/Parallax";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scroll } = useLenisScroll();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const { scrollYProgress } = useFramerScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    // Logic to show button when scrolled down, maybe needs global scroll instead of hero scroll
  });

  // Global scroll check for the "Back to Top" button since hero scrollYProgress is only for the hero section
  // We need a separate scroll tracker or use the global window scroll
  const { scrollYProgress: globalScroll } = useFramerScroll();

  useMotionValueEvent(globalScroll, "change", (latest) => {
    if (latest > 0.1) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  });

  // Parallax effect for the cloud
  // Moves up to create a parallax effect where it moves faster than the scroll
  const cloudYDesktop = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const cloudYMobile = useTransform(scrollYProgress, [0, 1], ["0%", "-20%"]);
  const cloudY = isMobile ? cloudYMobile : cloudYDesktop;

  const isLight = theme === "light";

  // Styles adapt to theme:
  // Dark Theme: Dark Overlay (Black) + White Text
  // Light Theme: Light Overlay (Coffee White) + Dark Text
  const overlayGradient = isLight
    ? "bg-gradient-to-r rtl:bg-gradient-to-l from-[#F5E6D3]/95 via-[#F5E6D3]/60 to-transparent" // Changed from #FDFBF7 (white) to #F5E6D3 (coffee white/beige)
    : "bg-gradient-to-r rtl:bg-gradient-to-l from-black/90 via-black/50 to-transparent";

  const titleColor = isLight ? "text-[#2B1810]" : "text-white"; // Darker text for light theme
  const subtitleColor = isLight ? "text-[#2B1810]" : "text-white"; // Increased contrast
  const highlightColor = isLight ? "text-[#A97142]" : "text-[#E6C698]"; // Darker gold for light theme
  const scrollColor = isLight ? "text-[#2B1810]/80" : "text-white/70";
  const scrollLineGradient = isLight ? "from-[#2B1810]" : "from-white/80";

  // Button Styles for Light Theme
  const outlineBtnClass = isLight
    ? "border-[#2B1810] bg-[#FDFBF7]/10 text-[#2B1810] hover:bg-[#2B1810] hover:text-white"
    : "border-white bg-black/10 text-white hover:bg-white hover:text-[#2B1810]";

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (scroll && target) {
      scroll.scrollTo(target);
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    if (scroll) {
      scroll.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Check if scrolled past 100px to show button
  const showScrollTop = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="relative h-screen w-full flex items-center justify-start bg-[var(--bg-primary)] z-50"
    >
      {/* Background with Parallax */}
      <Parallax
        className="absolute inset-0 z-0 bg-[var(--bg-primary)] backface-hidden"
        speed={0.2}
        isBackground
      >
        <Image
          src="/hero.png"
          alt="Sunrise over Haraz terraces"
          fill
          className="object-cover"
          priority
          onError={(e) => {
            e.currentTarget.src =
              "https://placehold.co/1920x1080/2B1810/FFFFFF?text=Mokha+Roots+Hero";
          }}
        />

        {/* Side Gradient Overlay - Adapts to Theme */}
        <div
          className={`absolute inset-0 ${overlayGradient} z-10 transition-all duration-700`}
        />

        {/* Subtle bottom gradient for blend - Uses CSS Var so it auto-switches */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--bg-primary)] to-transparent z-10" />
      </Parallax>

      {/* Content */}
      <div className="relative z-20 w-full max-w-[90%] xl:max-w-screen-2xl mx-auto px-6 md:px-12 lg:px-20 flex flex-col items-start text-start space-y-8 mt-10">
        <motion.h1
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className={`text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-tight whitespace-nowrap ${titleColor} transition-colors duration-700 ${
            isLight ? "" : "text-shadow-strong"
          }`}
        >
          {t.hero.title} <br />
          {/* Accent Color */}
          <span
            className={`${highlightColor} ${
              isLight ? "" : "drop-shadow-sm"
            } transition-colors duration-700`}
          >
            {t.hero.titleHighlight}
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className={`text-base sm:text-lg md:text-2xl max-w-2xl font-bold leading-relaxed ${
            isLight ? "" : "text-shadow-strong"
          } ${subtitleColor} transition-colors duration-700`}
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6 pt-8 w-full sm:w-auto"
        >
          <Button
            onClick={() => scrollTo("cafe")}
            className="bg-[#C69C6D] hover:bg-[#B08658] text-[#2B1810] font-medium px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full transition-all duration-300 shadow-lg shadow-black/20 hover:shadow-black/40 w-full sm:w-auto"
          >
            {t.hero.ctaCafe}
          </Button>
          <Button
            variant="outline"
            onClick={() => window.open("https://shop.mokharoots.ae", "_blank")}
            className={`px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg rounded-full backdrop-blur-sm transition-all duration-300 w-full sm:w-auto ${outlineBtnClass}`}
          >
            {t.hero.ctaShop}
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <span
          className={`text-[10px] md:text-xs uppercase tracking-[0.3em] font-light ${scrollColor} transition-colors duration-700`}
        >
          {t.hero.scroll}
        </span>
        <div
          className={`w-[1px] h-16 bg-gradient-to-b ${scrollLineGradient} to-transparent animate-pulse transition-colors duration-700`}
        />
      </motion.div>

      {/* Cloud Transition */}
      <motion.div
        style={{ y: cloudY }}
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-[900px] -left-[50%] w-[200%] z-10 pointer-events-none select-none mix-blend-normal"
      >
        <div className="relative w-full h-[1000px]">
          <Image
            src="/cloud.png"
            alt="Cloud transition"
            fill
            className={`object-contain object-top scale-[2.1] opacity-95 ${
              isLight ? "brightness-110 sepia-[0.1]" : ""
            }`}
            priority
          />
          {/* Soft blur for depth of field effect */}
          <div className="absolute inset-0 backdrop-blur-[0.5px]" />
        </div>
      </motion.div>

      {/* Back to Top Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
          pointerEvents: isVisible ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-[100] p-4 rounded-full shadow-lg backdrop-blur-md transition-colors duration-300 ${
          isLight
            ? "bg-[#2B1810]/10 text-[#2B1810] hover:bg-[#2B1810] hover:text-white border border-[#2B1810]/20"
            : "bg-white/10 text-white hover:bg-white hover:text-[#2B1810] border border-white/20"
        }`}
      >
        <ArrowUp size={24} />
      </motion.button>
    </section>
  );
}
