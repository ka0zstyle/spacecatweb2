"use client";

import { motion } from "framer-motion";
import { ExternalLink, Building2, Store, Briefcase, Images } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const portfolioItems = [
  {
    icon: Building2,
    title: "Sitios Web Corporativos",
    titleEn: "Corporate Websites",
    description: "P\u00e1ginas web profesionales para empresas con dise\u00f1o moderno y f\u00e1cil navegaci\u00f3n.",
    descriptionEn: "Professional web pages for companies with modern design and easy navigation.",
    color: "from-space-500 to-orange-400",
    stats: "150+ Proyectos",
  },
  {
    icon: Store,
    title: "Tiendas en L\u00ednea",
    titleEn: "Online Stores",
    description: "Tiendas virtuales completas con carrito de compras y sistema de pagos seguro.",
    descriptionEn: "Complete virtual stores with shopping cart and secure payment system.",
    color: "from-cosmic-500 to-blue-400",
    stats: "80+ Tiendas",
  },
  {
    icon: Briefcase,
    title: "P\u00e1ginas de Servicios",
    titleEn: "Service Pages",
    description: "Sitios web para profesionales y negocios de servicios con formularios de contacto.",
    descriptionEn: "Websites for professionals and service businesses with contact forms.",
    color: "from-purple-500 to-pink-400",
    stats: "120+ Sitios",
  },
  {
    icon: Images,
    title: "Portafolios Digitales",
    titleEn: "Digital Portfolios",
    description: "Galer\u00edas y portafolios para mostrar tu trabajo, productos o proyectos.",
    descriptionEn: "Galleries and portfolios to showcase your work, products, or projects.",
    color: "from-green-500 to-emerald-400",
    stats: "200+ Portafolios",
  },
];

export default function Portfolio() {
  const { t, language } = useLanguage();

  return (
    <section id="portfolio" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
            Portafolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Mira lo que nuestra Agencia{" "}
            <span className="text-gradient">Ofrece</span> y lo que Brindamos
          </h2>
        </ScrollReveal>

        {/* Portfolio Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {portfolioItems.map((item, index) => (
            <ScrollReveal key={item.title} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="p-8">
                  <div className="flex items-start justify-between mb-6">
                    <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center`}>
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/5 text-white/40 text-xs font-medium">
                      {item.stats}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-space-400 transition-colors">
                    {language === "es" ? item.title : item.titleEn}
                  </h3>
                  <p className="text-white/50 leading-relaxed mb-6">
                    {language === "es" ? item.description : item.descriptionEn}
                  </p>

                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-space-400 hover:text-space-300 transition-colors text-sm font-medium"
                  >
                    {t("portfolioCta") as string}
                    <ExternalLink className="w-4 h-4" />
                  </motion.button>
                </div>

                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500 pointer-events-none`} />
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
