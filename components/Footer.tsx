"use client";
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[var(--bg-secondary)] border-t border-[var(--text-primary)]/10 pt-12 md:pt-20 pb-10 relative overflow-hidden">
      {/* Background Texture/Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#2B1810]/20 to-black/40 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-3xl font-serif tracking-wider text-[var(--text-primary)]">{t.footer.about}</h3>
            <p className="text-[var(--text-primary)]/70 text-sm leading-relaxed max-w-xs">
               {t.hero.subtitle}
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-[var(--text-primary)]/5 flex items-center justify-center text-[var(--text-primary)]/70 hover:bg-[#8C6B4A] hover:text-white transition-all duration-300">
                <Instagram size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-[var(--text-primary)]/5 flex items-center justify-center text-[var(--text-primary)]/70 hover:bg-[#8C6B4A] hover:text-white transition-all duration-300">
                <Twitter size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-[var(--text-primary)]/5 flex items-center justify-center text-[var(--text-primary)]/70 hover:bg-[#8C6B4A] hover:text-white transition-all duration-300">
                <Facebook size={18} />
              </Link>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium text-[#8C6B4A] mb-6 uppercase tracking-widest text-sm">{t.footer.links}</h4>
            <ul className="space-y-4 text-sm text-[var(--text-primary)]/70">
              <li><Link href="#story" className="hover:text-[var(--text-primary)] transition-colors">{t.nav.story}</Link></li>
              <li><Link href="#farms" className="hover:text-[var(--text-primary)] transition-colors">{t.nav.farms}</Link></li>
              <li><Link href="#roastery" className="hover:text-[var(--text-primary)] transition-colors">{t.nav.roastery}</Link></li>
              <li><Link href="#visit" className="hover:text-[var(--text-primary)] transition-colors">{t.nav.visit}</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-medium text-[#8C6B4A] mb-6 uppercase tracking-widest text-sm">{t.footer.contact}</h4>
            <ul className="space-y-4 text-sm text-[var(--text-primary)]/70">
              <li className="flex items-start gap-3">
                <MapPin size={16} className="mt-1 text-[#8C6B4A]" />
                <span>Haraz Mountains, Yemen<br/>Dubai Design District, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-[#8C6B4A]" />
                <span>hello@mokharoots.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-[#8C6B4A]" />
                <span>+971 4 123 4567</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-medium text-[#8C6B4A] mb-6 uppercase tracking-widest text-sm">{t.footer.newsletter}</h4>
            <p className="text-[var(--text-primary)]/70 text-xs mb-4">Subscribe to receive updates on new harvests and exclusive offers.</p>
            <form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-[var(--text-primary)]/5 border border-[var(--text-primary)]/10 px-4 py-3 text-sm text-[var(--text-primary)] focus:outline-none focus:border-[#8C6B4A] transition-colors rounded-sm"
              />
              <button className="bg-[#8C6B4A] text-white px-4 py-3 text-sm font-medium tracking-wider hover:bg-[#7A5C40] transition-colors rounded-sm">
                {t.footer.subscribe}
              </button>
            </form>
          </div>

        </div>

        <div className="border-t border-[var(--text-primary)]/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[var(--text-primary)]/60">
          <p>© {currentYear} {t.footer.about}. {t.footer.rights}</p>
          <div className="flex gap-6">
             <Link href="#" className="hover:text-[var(--text-primary)] transition-colors">{t.footer.privacy}</Link>
             <Link href="#" className="hover:text-[var(--text-primary)] transition-colors">{t.footer.terms}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
