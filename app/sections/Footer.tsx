"use client";

import { motion } from "framer-motion";
import { Rocket, Heart, ArrowUp } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const footerLinks = [
  { label: "Inicio", href: "#home" },
  { label: "Servicios", href: "#services" },
  { label: "Portafolio", href: "#portfolio" },
  { label: "Precios", href: "#pricing" },
  { label: "Blog", href: "#blog" },
  { label: "Contacto", href: "#contact" },
];

export default function Footer() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative py-16 lg:py-20">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-space-500 to-cosmic-500 flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-bold text-white">SPACE<span className="text-space-400">CAT</span></span>
                <span className="block text-[10px] text-white/50 tracking-[0.3em]">WEB</span>
              </div>
            </div>
            <p className="text-white/50 text-sm leading-relaxed max-w-sm mb-6">
              Transformamos ideas en experiencias digitales excepcionales. Desarrollo web profesional con pasion y creatividad.
            </p>
            <div className="flex items-center gap-4">
              {["Twitter", "LinkedIn", "Instagram", "GitHub"].map((social) => (
                <motion.a
                  key={social}
                  whileHover={{ y: -2 }}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-space-500/30 transition-colors"
                >
                  <span className="text-xs font-bold">{social[0]}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t("footerLinks") as string}</h4>
            <ul className="space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-white/50 hover:text-space-400 transition-colors text-sm">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">{t("footerContact") as string}</h4>
            <ul className="space-y-3 text-sm text-white/50">
              <li>info@spacecatweb.com</li>
              <li>+58 424-3529962</li>
              <li>Venezuela / Remoto Global</li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm flex items-center gap-1">
            {t("footerText") as string} <Heart className="w-3 h-3 text-space-500" />
          </p>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-space-500/30 transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
