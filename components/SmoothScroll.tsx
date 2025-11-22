"use client";

import { createContext, useContext, useEffect, useState } from "react";
import Lenis from "lenis";

interface ScrollContextType {
  scroll: Lenis | null;
}

const ScrollContext = createContext<ScrollContextType>({ scroll: null });

export const useScroll = () => useContext(ScrollContext);

interface SmoothScrollProps {
  children: React.ReactNode;
  navbar?: React.ReactNode;
}

export default function SmoothScroll({ children, navbar }: SmoothScrollProps) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    const lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      touchMultiplier: 2,
    });

    setLenis(lenisInstance);

    function raf(time: number) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenisInstance.destroy();
    };
  }, []);

  return (
    <ScrollContext.Provider value={{ scroll: lenis }}>
      {navbar}
      <div className="min-h-screen w-full bg-[var(--bg-primary)] text-[var(--text-primary)] relative overflow-x-hidden">
        {children}
      </div>
    </ScrollContext.Provider>
  );
}
