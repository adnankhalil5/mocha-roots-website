"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll as useFramerScroll,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowUp, ArrowDown } from "lucide-react";
import { useScroll as useLenisScroll } from "./SmoothScroll";
import { useLanguage } from "./LanguageProvider";

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scroll } = useLenisScroll();
  const { t, locale } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    // Show video as soon as first frame is available
    const onData = () => setVideoLoaded(true);
    video.addEventListener("loadeddata", onData);
    // If already loaded (cached), show immediately
    if (video.readyState >= 2) setVideoLoaded(true);
    video.play().catch(() => {
      // Autoplay blocked — still show the poster/first frame
    });
    return () => video.removeEventListener("loadeddata", onData);
  }, []);

  const { scrollYProgress } = useFramerScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: globalScroll } = useFramerScroll();

  useMotionValueEvent(globalScroll, "change", (latest) => {
    setIsVisible(latest > 0.1);
  });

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

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#1a0e08]"
    >
      {/* Fallback background while video loads */}
      {!videoLoaded && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0e08] via-[#2b1810] to-[#1a0e08] z-[1]" />
      )}

      {/* Background Video */}
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        className={`absolute inset-0 w-full h-full object-cover z-[2] transition-opacity duration-700 ${videoLoaded ? "opacity-100" : "opacity-0"}`}
      >
        <source src="/main_video.mp4" type="video/mp4" />
      </video>

      {/* Overlays — cinematic vignette, no box effect */}
      <div className="absolute inset-0 bg-black/20 z-3 pointer-events-none" />
      <div className="absolute inset-0 bg-linear-to-b from-black/35 via-transparent to-[#1a0e08]/80 pointer-events-none z-4" />
      <div className="absolute inset-0 bg-linear-to-r from-black/40 via-black/10 to-transparent pointer-events-none z-4" />

      {/* Content — bottom-left editorial layout */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20 flex items-end pb-16 md:pb-20 min-h-screen">
        <div className="flex flex-col items-start max-w-xl space-y-5 md:space-y-6">

          {/* Eyebrow — editorial line + label, no pill */}
          <motion.div
            initial={{ opacity: 0, x: locale === 'ar' ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-px bg-[#D4A574]/80" />
            <span className="text-[11px] md:text-xs font-semibold tracking-[0.22em] uppercase text-[#D4A574]">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          {/* Title — word-by-word cinematic reveal */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.08, delayChildren: 0.35 } },
              hidden: {},
            }}
          >
            <h1 className="flex flex-wrap gap-x-[0.3em] gap-y-0 leading-[1.06]">
              {t.hero.title.split(" ").map((word: string, i: number) => (
                <span key={i} className="overflow-hidden inline-block">
                  <motion.span
                    className={`inline-block text-[2.8rem] sm:text-[3.8rem] md:text-[4.8rem] lg:text-[5.6rem] ${
                      locale === 'ar'
                        ? '[font-family:var(--font-custom)] font-bold leading-[1.15]'
                        : 'font-serif tracking-tight'
                    } text-white drop-shadow-[0_8px_32px_rgba(0,0,0,0.7)]`}
                    variants={{
                      hidden: { y: "105%", opacity: 0 },
                      visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
                    }}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>
            <div className="overflow-hidden mt-2.5">
              <motion.span
                className={`block text-[#D4A574] drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)] ${
                  locale === 'ar'
                    ? 'text-base md:text-lg font-normal [font-family:var(--font-custom)]'
                    : 'text-xs sm:text-sm md:text-sm font-light tracking-[0.38em] uppercase'
                }`}
                variants={{
                  hidden: { y: "100%", opacity: 0 },
                  visible: { y: 0, opacity: 1, transition: { duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                {t.hero.titleHighlight}
              </motion.span>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0, originX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.1, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="w-20 h-px bg-linear-to-r from-[#D4A574]/60 to-transparent"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm md:text-[0.9rem] font-light text-white/70 leading-relaxed tracking-wide max-w-xs"
          >
            {t.hero.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="flex flex-row items-center gap-3 pt-1"
          >
            <button
              onClick={() => scrollTo("cafe")}
              className="group inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 bg-white/8 text-white border border-[#D4A574]/45 backdrop-blur-md hover:bg-[#D4A574]/15 hover:border-[#D4A574]/70 hover:scale-105 shadow-lg shadow-black/20"
            >
              {t.hero.ctaCafe}
              <ArrowDown className="w-3 h-3 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={() => window.open("https://shop.mokharoots.ae", "_blank")}
              className="group inline-flex items-center justify-center gap-2 px-7 py-2.5 rounded-full text-[11px] font-semibold uppercase tracking-wider transition-all duration-300 bg-gold text-[#1a0e08] hover:bg-[#D4A574] hover:scale-105 shadow-lg shadow-gold/20"
            >
              {t.hero.ctaShop}
              <motion.span
                className="inline-block ml-0.5"
                animate={{ x: [0, 3, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="hidden md:flex absolute bottom-10 left-1/2 -translate-x-1/2 flex-col items-center gap-3 z-20"
      >
        <span className="text-[10px] md:text-xs uppercase tracking-[0.3em] font-medium text-white/50">
          {t.hero.scroll}
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="p-2 rounded-full border border-white/30 text-white/50"
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>

      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: isVisible ? 1 : 0,
          scale: isVisible ? 1 : 0.8,
          pointerEvents: isVisible ? "auto" : "none",
        }}
        transition={{ duration: 0.3 }}
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 z-[100] p-4 rounded-full shadow-lg backdrop-blur-md transition-all duration-500 hover:scale-110 bg-[#2b1810] text-[#C69C6D] hover:bg-[#3d2418]"
      >
        <ArrowUp size={20} />
      </motion.button>

      <div className="absolute bottom-0 left-0 right-0 h-24 pointer-events-none bg-gradient-to-t from-[#1a0e08]/60 to-transparent z-10" />
    </section>
  );
}
