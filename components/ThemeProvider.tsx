"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: (newTheme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: "dark",
  toggleTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [targetTheme, setTargetTheme] = useState<Theme | null>(null);

  // Load saved theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
      if (savedTheme === "light") {
        document.documentElement.classList.add("light");
      } else {
        document.documentElement.classList.remove("light");
      }
    }
  }, []);

  const toggleTheme = (newTheme: Theme) => {
    if (newTheme === theme || isTransitioning) return;
    
    setTargetTheme(newTheme);
    setIsTransitioning(true);
  };

  // Effect to trigger actual theme change mid-animation
  useEffect(() => {
    if (isTransitioning && targetTheme) {
      const timer = setTimeout(() => {
        setTheme(targetTheme);
        if (targetTheme === "light") {
          document.documentElement.classList.add("light");
        } else {
          document.documentElement.classList.remove("light");
        }
        localStorage.setItem("theme", targetTheme);
      }, 400); // Sync with animation "cover" time (faster now)

      const cleanup = setTimeout(() => {
        setIsTransitioning(false);
        setTargetTheme(null);
      }, 1000); // Total animation time (faster now)

      return () => {
        clearTimeout(timer);
        clearTimeout(cleanup);
      };
    }
  }, [isTransitioning, targetTheme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
      <ThemeTransition isTransitioning={isTransitioning} targetTheme={targetTheme} />
    </ThemeContext.Provider>
  );
}

function ThemeTransition({ isTransitioning, targetTheme }: { isTransitioning: boolean; targetTheme: Theme | null }) {
  // Determine which logo to show on top of the flood fill
  // If filling with Light color (for Light theme), show Dark logo
  // If filling with Dark color (for Dark theme), show Light logo
  const logoSrc = targetTheme === "light" ? "/logodark.svg" : "/logoLight.svg";
  const bgColor = targetTheme === "light" ? "#EBE3D5" : "#2B1810";

  return (
    <AnimatePresence>
      {isTransitioning && targetTheme && (
        <>
          {/* The Liquid Layer */}
          <motion.div
            initial={{ clipPath: "circle(0% at 50% 0%)" }}
            animate={{ clipPath: "circle(150% at 50% 50%)" }}
            exit={{ clipPath: "circle(0% at 50% 100%)", opacity: 0 }} 
            transition={{ 
              duration: 0.8, 
              ease: [0.7, 0, 0.3, 1], // Custom bezier for "liquid" feel
            }}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: bgColor,
              zIndex: 9999,
              pointerEvents: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
             {/* Centered Logo Watermark */}
             <motion.div
               initial={{ opacity: 0, scale: 0.8 }}
               animate={{ opacity: 0.15, scale: 1 }}
               exit={{ opacity: 0, scale: 1.2 }}
               transition={{ duration: 0.5 }}
               className="relative w-64 h-64 md:w-96 md:h-96"
             >
                <Image 
                  src={logoSrc}
                  alt="Mokha Roots"
                  fill
                  className="object-contain"
                  priority
                />
             </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
