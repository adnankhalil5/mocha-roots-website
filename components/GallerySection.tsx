"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface GallerySectionProps {
  images?: string[];
}

const INITIAL_MOBILE_COUNT = 9;

export default function GallerySection({ images = [] }: GallerySectionProps) {
  const { t } = useLanguage();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const navigateImage = useCallback(
    (direction: number) => {
      setSelectedImageIndex((prev) => {
        if (prev === null) return null;
        const newIndex = prev + direction;
        if (newIndex < 0) return images.length - 1;
        if (newIndex >= images.length) return 0;
        return newIndex;
      });
    },
    [images.length]
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImageIndex(null);
      if (e.key === "ArrowLeft") navigateImage(-1);
      if (e.key === "ArrowRight") navigateImage(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [navigateImage]);

  useEffect(() => {
    if (selectedImageIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [selectedImageIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    touchEndX.current = e.changedTouches[0].clientX;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      navigateImage(diff > 0 ? 1 : -1);
    }
  };

  if (!images || images.length === 0) {
    return (
      <section id="gallery" className="w-full py-24 px-6 bg-[#fdfbf7] text-center">
        <p className="text-[#2b1810]/50 italic">{t.gallery.emptyState}</p>
      </section>
    );
  }

  const visibleImages = isMobile && !showAll ? images.slice(0, INITIAL_MOBILE_COUNT) : images;
  const remainingCount = images.length - INITIAL_MOBILE_COUNT;

  // Distribute images into columns for masonry layout
  const columnCount = isMobile ? 2 : 3;
  const columns: string[][] = Array.from({ length: columnCount }, () => []);
  visibleImages.forEach((img, i) => {
    columns[i % columnCount].push(img);
  });

  return (
    <section id="gallery" className="relative w-full py-24 md:py-32 bg-[#fdfbf7] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center justify-center gap-3 mb-5"
          >
            <span className="w-8 h-px bg-[#8B4513]/50" />
            <span className="text-[10px] md:text-[11px] font-medium tracking-[0.25em] uppercase text-[#8B4513]/80">
              {t.gallery.eyebrow}
            </span>
            <span className="w-8 h-px bg-[#8B4513]/50" />
          </motion.div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif tracking-tight text-[#2b1810] mb-4">
            {t.gallery.title}
          </h2>
          <p className="text-[#2b1810]/50 text-base md:text-lg max-w-xl mx-auto">
            {t.gallery.subtitle}
          </p>
        </motion.div>

        {/* Masonry Grid */}
        <div className={`grid gap-3 md:gap-4 ${isMobile ? "grid-cols-2" : "grid-cols-3"}`}>
          {columns.map((col, colIndex) => (
            <div key={colIndex} className="flex flex-col gap-3 md:gap-4">
              {col.map((src) => {
                const originalIndex = images.indexOf(src);
                return (
                  <motion.div
                    key={src}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: (originalIndex % 6) * 0.05 }}
                    className="group relative cursor-pointer overflow-hidden rounded-xl md:rounded-2xl shadow-md shadow-[#2b1810]/8 hover:shadow-xl hover:shadow-[#2b1810]/15 transition-shadow duration-500"
                    onClick={() => setSelectedImageIndex(originalIndex)}
                  >
                    <Image
                      src={src}
                      alt={t.gallery.imageAlt.replace("{index}", String(originalIndex + 1))}
                      width={800}
                      height={600}
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes={isMobile ? "50vw" : "(max-width: 1200px) 33vw, 400px"}
                    />

                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-t from-[#2b1810]/70 via-[#2b1810]/20 to-transparent flex items-end justify-between p-4">
                      <span className="px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                        {originalIndex + 1} / {images.length}
                      </span>
                      <div className="w-9 h-9 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                        </svg>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Show More button (mobile only) */}
        {isMobile && !showAll && remainingCount > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-8 text-center"
          >
            <button
              onClick={() => setShowAll(true)}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#2b1810] text-white text-sm font-semibold tracking-wide hover:bg-[#3d2418] active:scale-95 transition-all shadow-lg shadow-[#2b1810]/20"
            >
              {t.gallery.showMore.replace("{count}", String(remainingCount))}
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setSelectedImageIndex(null)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              className="absolute top-4 right-4 md:top-6 md:right-6 z-[101] p-3 rounded-full bg-white/10 hover:bg-white/20 active:bg-white/30 transition-colors"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImageIndex(null);
              }}
            >
              <X className="w-5 h-5 md:w-6 md:h-6 text-white" />
            </button>

            <button
              className="absolute left-2 md:left-8 z-[101] p-2 md:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage(-1);
              }}
            >
              <ChevronLeft className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </button>

            <button
              className="absolute right-2 md:right-8 z-[101] p-2 md:p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors hidden md:flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation();
                navigateImage(1);
              }}
            >
              <ChevronRight className="w-6 h-6 md:w-8 md:h-8 text-white" />
            </button>

            <motion.div
              key={selectedImageIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-[92vw] h-[75vh] md:w-full md:h-full md:max-w-5xl md:max-h-[85vh] flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={images[selectedImageIndex]}
                alt={t.gallery.imageViewAlt.replace("{index}", String(selectedImageIndex + 1))}
                fill
                className="object-contain"
                sizes="100vw"
                priority
              />
            </motion.div>

            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-3">
              <button
                className="md:hidden p-2.5 rounded-full bg-white/10 active:bg-white/25"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage(-1);
                }}
              >
                <ChevronLeft className="w-5 h-5 text-white" />
              </button>
              <span className="px-4 py-2 rounded-full bg-white/10 text-white font-mono text-sm">
                {selectedImageIndex + 1} / {images.length}
              </span>
              <button
                className="md:hidden p-2.5 rounded-full bg-white/10 active:bg-white/25"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateImage(1);
                }}
              >
                <ChevronRight className="w-5 h-5 text-white" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
