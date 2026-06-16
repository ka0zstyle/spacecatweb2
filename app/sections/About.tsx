"use client";

import { motion } from "framer-motion";
import { Code, ShoppingCart, TrendingUp, Headphones, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const features = [
  {
    icon: Code,
    title: "Desarrollo Web Personalizado",
    titleEn: "Custom Web Development",
    description: "Sitios web a medida con tecnolog\u00edas modernas y dise\u00f1o responsive.",
    descriptionEn: "Custom websites with modern technologies and responsive design.",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce de Alto Rendimiento",
    titleEn: "High-Performance E-Commerce",
    description: "Tiendas online optimizadas para conversiones y experiencia de usuario.",
    descriptionEn: "Online stores optimized for conversions and user experience.",
  },
  {
    icon: TrendingUp,
    title: "SEO y Marketing Digital",
    titleEn: "SEO and Digital Marketing",
    description: "Estrategias que posicionan tu marca y aumentan tu visibilidad online.",
    descriptionEn: "Strategies that position your brand and increase online visibility.",
  },
  {
    icon: Headphones,
    title: "Soporte 24/7",
    titleEn: "24/7 Support",
    description: "Asistencia t\u00e9cnica continua para mantener tu sitio siempre funcionando.",
    descriptionEn: "Continuous technical assistance to keep your site always running.",
  },
];

export default function About() {
  const { t, language } = useLanguage();

  return (
    <section id="about" className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-space-500/10 to-cosmic-500/10 rounded-3xl blur-2xl" />

              <div className="relative">
                <span className="inline-block px-4 py-1.5 rounded-full bg-space-500/10 border border-space-500/20 text-space-400 text-sm font-medium mb-6">
                  Sobre Nosotros
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
                  {t("aboutTitle") as string}
                </h2>

                <p className="text-lg text-white/60 leading-relaxed mb-8">
                  {t("aboutDescription") as string}
                </p>

                <div className="space-y-4">
                  {[
                    "Equipo multidisciplinario de expertos",
                    "M\u00e1s de 5 a\u00f1os de experiencia",
                    "Proyectos entregados a tiempo",
                    "Satisfacci\u00f3n garantizada",
                  ].map((item, index) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center gap-3"
                    >
                      <CheckCircle2 className="w-5 h-5 text-space-400 flex-shrink-0" />
                      <span className="text-white/70">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Content - Feature Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((feature, index) => (
              <ScrollReveal key={feature.title} delay={index * 0.1} direction="scale">
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-space-500/30 hover:bg-white/[0.07] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center mb-4 group-hover:from-space-500/30 group-hover:to-cosmic-500/30 transition-colors">
                    <feature.icon className="w-6 h-6 text-space-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {language === "es" ? feature.title : feature.titleEn}
                  </h3>
                  <p className="text-sm text-white/50 leading-relaxed">
                    {language === "es" ? feature.description : feature.descriptionEn}
                  </p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
