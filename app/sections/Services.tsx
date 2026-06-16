"use client";

import { motion } from "framer-motion";
import { Globe, ShoppingBag, Search, Megaphone, Lightbulb, Rocket, Wrench } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web",
    titleEn: "Web Development",
    description: "Sitios web personalizados con stacks modernos, arquitectura enfocada en conversi\u00f3n y UX responsive.",
    descriptionEn: "Custom websites with modern stacks, conversion-focused architecture, and responsive UX.",
    color: "from-space-500 to-orange-400",
  },
  {
    icon: ShoppingBag,
    title: "Soluciones E-Commerce",
    titleEn: "E-Commerce Solutions",
    description: "Ecosistemas de comercio con pagos seguros, automatizaci\u00f3n de fulfillment y tableros de conversi\u00f3n.",
    descriptionEn: "Commerce ecosystems with secure payments, fulfillment automation, and conversion dashboards.",
    color: "from-cosmic-500 to-blue-400",
  },
  {
    icon: Search,
    title: "Optimizaci\u00f3n SEO",
    titleEn: "SEO Optimization",
    description: "SEO t\u00e9cnico, experimentaci\u00f3n on-page y pipelines anal\u00edticos que elevan tu posicionamiento y revenue.",
    descriptionEn: "Technical SEO, on-page experimentation, and analytical pipelines that elevate your ranking and revenue.",
    color: "from-purple-500 to-pink-400",
  },
  {
    icon: Megaphone,
    title: "Marketing Digital",
    titleEn: "Digital Marketing",
    description: "Campa\u00f1as de rendimiento full-funnel, journeys automatizados y growth loops hechos a la medida.",
    descriptionEn: "Full-funnel performance campaigns, automated journeys, and custom growth loops.",
    color: "from-green-500 to-emerald-400",
  },
];

const highlights = [
  {
    icon: Lightbulb,
    title: "Planificaci\u00f3n Inicial",
    titleEn: "Initial Planning",
    description: "Reuniones para entender tu negocio, definir objetivos y crear un plan claro del proyecto.",
    descriptionEn: "Meetings to understand your business, define objectives, and create a clear project plan.",
  },
  {
    icon: Rocket,
    title: "Desarrollo R\u00e1pido",
    titleEn: "Rapid Development",
    description: "Creamos tu sitio web en etapas, mostr\u00e1ndote avances paso por paso para tu aprobaci\u00f3n.",
    descriptionEn: "We build your website in stages, showing you progress step by step for your approval.",
  },
  {
    icon: Wrench,
    title: "Soporte Continuo",
    titleEn: "Continuous Support",
    description: "Ayuda despu\u00e9s del lanzamiento, actualizaciones y mejoras para mantener tu sitio funcionando bien.",
    descriptionEn: "Post-launch help, updates, and improvements to keep your site running smoothly.",
  },
];

export default function Services() {
  const { t, language } = useLanguage();

  return (
    <section id="services" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-cosmic-500/10 border border-cosmic-500/20 text-cosmic-400 text-sm font-medium mb-6">
            Nuestros Servicios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Haz crecer tu sitio web con nuestros servicios{" "}
            <span className="text-gradient">Expertos</span> y Soluciones
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t("servicesDescription") as string}
          </p>
        </ScrollReveal>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {services.map((service, index) => (
            <ScrollReveal key={service.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -12, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />

                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} bg-opacity-20 flex items-center justify-center mb-5`}>
                  <service.icon className="w-7 h-7 text-white" />
                </div>

                <h3 className="text-xl font-semibold text-white mb-3">
                  {language === "es" ? service.title : service.titleEn}
                </h3>
                <p className="text-sm text-white/50 leading-relaxed">
                  {language === "es" ? service.description : service.descriptionEn}
                </p>

                <div className="absolute top-4 right-4 w-8 h-8 border-t border-r border-white/5 rounded-tr-lg group-hover:border-space-500/30 transition-colors" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Highlights Section */}
        <ScrollReveal>
          <div className="relative rounded-3xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 p-8 lg:p-12">
            <div className="absolute inset-0 bg-gradient-to-r from-space-500/5 to-cosmic-500/5 rounded-3xl" />

            <div className="relative">
              <div className="text-center mb-10">
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                  {t("servicesHighlightTitle") as string}
                </h3>
                <p className="text-white/50 max-w-xl mx-auto">
                  {t("servicesHighlightIntro") as string}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {highlights.map((highlight, index) => (
                  <ScrollReveal key={highlight.title} delay={index * 0.15}>
                    <motion.div
                      whileHover={{ y: -4 }}
                      className="flex flex-col items-center text-center p-6 rounded-2xl bg-white/5 border border-white/5 hover:border-space-500/20 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center mb-4">
                        <highlight.icon className="w-5 h-5 text-space-400" />
                      </div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        {language === "es" ? highlight.title : highlight.titleEn}
                      </h4>
                      <p className="text-sm text-white/50">
                        {language === "es" ? highlight.description : highlight.descriptionEn}
                      </p>
                    </motion.div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
