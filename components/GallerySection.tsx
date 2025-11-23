"use client";
import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { useLanguage } from "./LanguageProvider";

interface GallerySectionProps {
  images?: string[];
}

export default function GallerySection({ images = [] }: GallerySectionProps) {
  const { t } = useLanguage();
  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImageIndex(null);
      if (e.key === "ArrowLeft" && selectedImageIndex !== null) {
        navigateImage(-1);
      }
      if (e.key === "ArrowRight" && selectedImageIndex !== null) {
        navigateImage(1);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedImageIndex]);

  const navigateImage = useCallback((direction: number) => {
    if (selectedImageIndex === null) return;
    const newIndex = selectedImageIndex + direction;
    if (newIndex >= 0 && newIndex < images.length) {
      setSelectedImageIndex(newIndex);
    } else if (newIndex < 0) {
      setSelectedImageIndex(images.length - 1); // Loop to end
    } else {
      setSelectedImageIndex(0); // Loop to start
    }
  }, [selectedImageIndex, images.length]);

  if (!images || images.length === 0) {
    return (
        <section id="gallery" className="w-full py-24 px-6 bg-[var(--bg-primary)] text-center">
             <p className="text-white/50 italic">No images to display currently.</p>
        </section>
    );
  }

  // Masonry columns logic
  const columns = [[], [], []] as string[][];
  images.forEach((img, i) => {
    columns[i % 3].push(img);
  });

  // We also need to map the original index to the column items to open the correct image
  const getImageIndex = (colIndex: number, imgIndex: number) => {
     // This is a bit tricky with the modulo split. 
     // Re-calculating: 
     // Col 0 has indices: 0, 3, 6... => i*3 + 0
     // Col 1 has indices: 1, 4, 7... => i*3 + 1
     // Col 2 has indices: 2, 5, 8... => i*3 + 2
     return imgIndex * 3 + colIndex;
  };

  return (
    <section 
      id="gallery"
      className="relative w-full py-12 md:py-24 px-6 md:px-12 bg-[var(--bg-primary)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto mb-8 md:mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-5xl font-light mb-4 font-serif text-[var(--text-primary)]"
        >
          {t.gallery.title}
        </motion.h2>
        <motion.div 
          initial={{ width: 0 }}
          whileInView={{ width: "100px" }}
          viewport={{ once: true }}
          className="h-0.5 bg-[#C6A87C] mx-auto mb-4 md:mb-6"
        />
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-[var(--text-primary)]/80 tracking-wide text-base md:text-lg"
        >
          {t.gallery.subtitle}
        </motion.p>
      </div>

      {/* Masonry Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[0, 1, 2].map((colIndex) => (
          <div key={colIndex} className="flex flex-col gap-6">
            {columns[colIndex].map((src, imgIndex) => {
                const originalIndex = getImageIndex(colIndex, imgIndex);
                // Guard against out of bounds if images array is small
                if (originalIndex >= images.length) return null;

                return (
                  <motion.div 
                    key={src}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: originalIndex * 0.05, duration: 0.6 }}
                    className="relative group cursor-zoom-in overflow-hidden rounded-lg shadow-lg"
                    onClick={() => setSelectedImageIndex(originalIndex)}
                  >
                    <div className="relative w-full">
                        {/* Use width/height auto style for masonry effect */}
                        <Image
                            src={src}
                            alt={`Gallery Image ${originalIndex + 1}`}
                            width={800} 
                            height={600}
                            className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                             onError={(e) => {
                                const target = e.currentTarget;
                                if (!target.src.includes('placehold.co')) {
                                    target.src = `https://placehold.co/600x800/2B1810/FFFFFF?text=Mokha+${originalIndex+1}`;
                                }
                            }}
                        />
                    </div>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-[2px]">
                        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                            <ZoomIn className="w-10 h-10 text-white opacity-80" />
                        </div>
                    </div>
                  </motion.div>
                );
            })}
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImageIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImageIndex(null)}
          >
            {/* Close Button */}
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors z-[101] p-2 bg-black/20 rounded-full backdrop-blur-sm"
              onClick={(e) => {
                  e.stopPropagation(); // Prevent clicking the overlay behind it
                  setSelectedImageIndex(null);
              }}
            >
              <X className="w-8 h-8" />
            </button>

            {/* Navigation Buttons */}
            <button 
              className="absolute left-4 md:left-8 text-white/50 hover:text-white transition-colors p-4 z-[101] hidden md:block"
              onClick={(e) => { e.stopPropagation(); navigateImage(-1); }}
            >
              <ChevronLeft className="w-10 h-10" />
            </button>

            <button 
              className="absolute right-4 md:right-8 text-white/50 hover:text-white transition-colors p-4 z-[101] hidden md:block"
              onClick={(e) => { e.stopPropagation(); navigateImage(1); }}
            >
              <ChevronRight className="w-10 h-10" />
            </button>

            {/* Main Image */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full h-full max-w-6xl max-h-[90vh] flex items-center justify-center pointer-events-none"
            >
                <div className="relative w-full h-full pointer-events-auto" onClick={(e) => e.stopPropagation()}>
                  <Image
                    src={images[selectedImageIndex]}
                    alt={`Gallery View ${selectedImageIndex + 1}`}
                    fill
                    className="object-contain"
                    sizes="100vw"
                    priority
                  />
                </div>
            </motion.div>

             {/* Mobile Navigation Hints */}
             <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-8 md:hidden pointer-events-none">
                <button 
                  className="p-2 bg-white/10 rounded-full backdrop-blur-md pointer-events-auto"
                  onClick={(e) => { e.stopPropagation(); navigateImage(-1); }}
                >
                  <ChevronLeft className="w-6 h-6 text-white" />
                </button>
                <button 
                  className="p-2 bg-white/10 rounded-full backdrop-blur-md pointer-events-auto"
                  onClick={(e) => { e.stopPropagation(); navigateImage(1); }}
                >
                  <ChevronRight className="w-6 h-6 text-white" />
                </button>
             </div>
             
             {/* Counter */}
             <div className="absolute bottom-8 right-8 text-white/50 font-mono hidden md:block">
                {selectedImageIndex + 1} / {images.length}
             </div>

          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
