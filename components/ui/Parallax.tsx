"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  isBackground?: boolean;
}

export default function Parallax({ 
  children, 
  speed = 0.5, 
  className = "",
  isBackground = false
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Calculate movement
  // speed 1 = 100% of the movement range
  // standard parallax: bg moves slower (or reverse)
  
  const movement = speed * 50; // percentage
  
  const y = useTransform(scrollYProgress, [0, 1], [`${-movement}%`, `${movement}%`]);
  
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div 
        style={{ 
          y,
          height: isBackground ? "120%" : "100%",
          top: isBackground ? "-10%" : "0",
          position: "relative"
        }} 
        className="w-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}
