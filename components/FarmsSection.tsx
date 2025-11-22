"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "./ui/Button";
import { useLanguage } from "./LanguageProvider";
import Parallax from "./ui/Parallax";

export default function FarmsSection() {
  const { t } = useLanguage();

  return (
    <section 
      id="farms"
      className="relative min-h-screen w-full flex flex-col md:flex-row bg-[var(--bg-primary)] overflow-hidden"
    >
      {/* Stylized Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_#4a2c1d_0%,_transparent_50%)] opacity-40 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_#4a2c1d_0%,_transparent_50%)] opacity-40 pointer-events-none z-0" />

      {/* Image Left */}
      <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen order-1">
        <div 
           className="absolute inset-0 w-full h-full"
           style={{
             // Fade the edge connected to the text (right edge) and top/bottom slightly
             maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, black 0%, black 80%, transparent 100%)',
             WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to left, black 0%, black 80%, transparent 100%)',
             maskComposite: 'intersect',
             WebkitMaskComposite: 'source-in'
           }}
        >
           <Parallax speed={0.4} className="absolute inset-0 w-full h-full">
             <div 
               className="absolute inset-0 w-full h-[140%] -top-[20%] bg-[var(--bg-primary)] backface-hidden"
             >
               <Image
                src="/2600.jpg"
                alt="Jabal Bunn Estate 2600m"
                fill
                className="object-cover"
                priority
                onError={(e) => {
                 e.currentTarget.src = "https://placehold.co/800x1200/2B1810/FFFFFF?text=Our+Farms";
                }}
              />
             </div>
           </Parallax>
           <div className="absolute inset-0 bg-[var(--bg-primary)]/10 mix-blend-overlay pointer-events-none" />
        </div>
      </div>

      {/* Text Right */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 order-2 relative z-10">
        <div className="max-w-xl w-full space-y-8">
          <motion.div
             initial={{ opacity: 0, x: 50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="text-[#8C6B4A] uppercase tracking-widest text-xs sm:text-sm mb-2 font-bold">{t.farms.label}</h4>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light mb-6 leading-tight text-[var(--text-primary)]">{t.farms.title}</h2>
            <div className="space-y-6 text-[var(--text-primary)]/80 font-light leading-relaxed text-base sm:text-lg">
              <p>{t.farms.p1}</p>
              <p>{t.farms.p2}</p>
            </div>
            <div className="pt-8">
              <Button variant="outline" className="border-[#8C6B4A] text-[#8C6B4A] hover:bg-[#8C6B4A] hover:text-white w-full sm:w-auto">
                {t.farms.cta}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
