"use client";

import { useTheme } from "./ThemeProvider";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useLanguage();

  return (
    <div className="flex items-center gap-3 border-l border-white/20 pl-4 ml-4">
      <span className="hidden xl:block text-[10px] uppercase tracking-widest opacity-80 font-medium">
        {t.footer.chooseCoffee}
      </span>
      <div className="relative flex bg-black/20 backdrop-blur-md rounded-full p-1 border border-white/10">
        <button
          onClick={() => toggleTheme("light")}
          className={`relative z-10 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors duration-300 ${
            theme === "light" ? "text-[#2B1810]" : "text-white/60 hover:text-white"
          }`}
        >
          {t.footer.flatWhite}
          {theme === "light" && (
            <motion.div
              layoutId="activeTheme"
              className="absolute inset-0 bg-[#EBE3D5] rounded-full -z-10 shadow-sm"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
        </button>
        
        <button
          onClick={() => toggleTheme("dark")}
          className={`relative z-10 px-3 py-1.5 rounded-full text-[10px] font-bold tracking-wider uppercase transition-colors duration-300 ${
            theme === "dark" ? "text-white" : "text-white/60 hover:text-white"
          }`}
        >
          {t.footer.drip}
          {theme === "dark" && (
            <motion.div
              layoutId="activeTheme"
              className="absolute inset-0 bg-[#2B1810] rounded-full -z-10 shadow-sm"
              transition={{ type: "spring", stiffness: 400, damping: 30 }}
            />
          )}
        </button>
      </div>
    </div>
  );
}
