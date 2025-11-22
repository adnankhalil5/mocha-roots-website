"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "./LanguageProvider";
import Parallax from "./ui/Parallax";

export default function StorySection() {
  const { t } = useLanguage();

  return (
    <section 
      id="story"
      className="relative min-h-screen w-full flex flex-col md:flex-row bg-[var(--bg-primary)] overflow-hidden"
    >
      {/* Stylized Background Elements - Global */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#4a2c1d_0%,_transparent_50%)] opacity-40 pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_#4a2c1d_0%,_transparent_50%)] opacity-40 pointer-events-none z-0" />
      
      {/* Text Content - Left Half */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 md:p-24 order-2 md:order-1 relative z-10">
        <div className="max-w-xl w-full space-y-8">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true, margin: "-100px" }}
             transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h4 className="text-[#8C6B4A] uppercase tracking-widest text-xs sm:text-sm mb-2 font-bold">{t.story.label}</h4>
            <h2 className="text-3xl sm:text-4xl md:text-6xl font-light mb-6 leading-tight text-[var(--text-primary)]">{t.story.title}</h2>
            <div className="space-y-6 text-[var(--text-primary)]/90 font-light leading-relaxed text-base sm:text-lg">
              <p>{t.story.p1}</p>
              <p>{t.story.p2}</p>
              <p>{t.story.p3}</p>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Image Content - Right Half */}
      <div className="w-full md:w-1/2 relative min-h-[50vh] md:min-h-screen order-1 md:order-2">
         <div 
           className="absolute inset-0 w-full h-full"
           style={{
             // Only fade the edge connected to the text (left edge on LTR, right on RTL) and top/bottom slightly
             maskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, black 0%, black 80%, transparent 100%)',
             WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, black 10%, black 90%, transparent 100%), linear-gradient(to right, black 0%, black 80%, transparent 100%)',
             maskComposite: 'intersect',
             WebkitMaskComposite: 'source-in'
           }}
         >
           <Parallax speed={0.4} className="absolute inset-0 w-full h-full">
             <div 
               className="absolute inset-0 w-full h-[140%] -top-[20%] bg-[var(--bg-primary)] backface-hidden"
             >
               <Image
                src="/ourroots.jpg"
                alt="Ancient port of Mokha"
                fill
                className="object-cover"
                priority
                onError={(e) => {
                 e.currentTarget.src = "https://placehold.co/800x1200/2B1810/FFFFFF?text=Our+Roots";
                }}
              />
             </div>
           </Parallax>
           {/* Overlay to color match the engraved look */}
           <div className="absolute inset-0 bg-[var(--bg-primary)]/10 mix-blend-overlay pointer-events-none" />
         </div>
      </div>
    </section>
  );
}
