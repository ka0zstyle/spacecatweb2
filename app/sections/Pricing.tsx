"use client";

import { motion } from "framer-motion";
import { Check, Star, Zap, Crown, Rocket } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const plans = [
  {
    name: "Paquete 1",
    nameEn: "Package 1",
    price: "$400",
    period: "Pago \u00fanico",
    periodEn: "One-time payment",
    description: "Perfecto para emprendedores y peque\u00f1os negocios",
    descriptionEn: "Perfect for entrepreneurs and small businesses",
    icon: Zap,
    features: [
      "Dise\u00f1o responsivo",
      "Men\u00fa de 4 pesta\u00f1as",
      "Informaci\u00f3n sobre empresa, servicios, productos y contacto",
      "Banner animados",
      "Botones de redes sociales",
      "Dise\u00f1o personalizado",
      "Seguridad SSL",
      "Web optimizada",
      "Hosting de alto rendimiento",
      "Dominio por 1 a\u00f1o",
      "SEO B\u00e1sico",
      "Soporte t\u00e9cnico 30 d\u00edas",
    ],
    featuresEn: [
      "Responsive design",
      "4-tab menu",
      "Company, services, products & contact info",
      "Animated banners",
      "Social media buttons",
      "Custom design",
      "SSL Security",
      "Optimized website",
      "High-performance hosting",
      "1-year domain",
      "Basic SEO",
      "30-day technical support",
    ],
    popular: false,
  },
  {
    name: "Paquete 2",
    nameEn: "Package 2",
    price: "$700",
    period: "Pago \u00fanico",
    periodEn: "One-time payment",
    description: "Ideal para negocios en crecimiento",
    descriptionEn: "Ideal for growing businesses",
    icon: Star,
    features: [
      "Todo del Paquete 1",
      "Men\u00fa personalizado",
      "Galer\u00eda (Im\u00e1genes/V\u00eddeos)",
      "Mapa de ubicaci\u00f3n",
      "Contacto v\u00eda WhatsApp",
      "SEO Avanzado",
      "Soporte t\u00e9cnico 90 d\u00edas",
    ],
    featuresEn: [
      "Everything from Package 1",
      "Custom menu",
      "Gallery (Images/Videos)",
      "Location map",
      "WhatsApp contact",
      "Advanced SEO",
      "90-day technical support",
    ],
    popular: true,
  },
  {
    name: "Paquete 3",
    nameEn: "Package 3",
    price: "$1,200",
    period: "Pago \u00fanico",
    periodEn: "One-time payment",
    description: "Soluci\u00f3n completa para e-commerce",
    descriptionEn: "Complete e-commerce solution",
    icon: Crown,
    features: [
      "Todo del Paquete 2",
      "Control de categor\u00edas/productos",
      "Carrito de compras",
      "Filtro de b\u00fasqueda",
      "Registro/Control de clientes",
      "Control de pedidos en l\u00ednea",
      "Plataforma de pago integrada",
      "SEO Profesional",
      "Soporte t\u00e9cnico 180 d\u00edas",
    ],
    featuresEn: [
      "Everything from Package 2",
      "Category/product management",
      "Shopping cart",
      "Search filter",
      "Customer registration/management",
      "Online order management",
      "Integrated payment platform",
      "Professional SEO",
      "180-day technical support",
    ],
    popular: false,
  },
];

export default function Pricing() {
  const { t, language } = useLanguage();

  return (
    <section id="pricing" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
            Precios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Elige tu{" "}
            <span className="text-gradient">Plan</span> Perfecto
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t("pricingSubtitle") as string}
          </p>
        </ScrollReveal>

        {/* Payment Info Banner */}
        <ScrollReveal>
          <div className="relative mb-16 p-6 rounded-2xl bg-gradient-to-r from-space-500/10 to-cosmic-500/10 border border-space-500/20">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-space-500 to-cosmic-500 flex items-center justify-center flex-shrink-0">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white">{t("paymentTitle") as string}</h3>
                  <p className="text-sm text-white/50">{t("paymentSubtitle") as string}</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2.5 bg-gradient-to-r from-space-500 to-cosmic-500 text-white font-medium rounded-full hover:shadow-lg hover:shadow-space-500/25 transition-shadow text-sm whitespace-nowrap"
              >
                {t("paymentCta") as string}
              </motion.button>
            </div>
          </div>
        </ScrollReveal>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {plans.map((plan, index) => (
            <ScrollReveal key={plan.name} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className={`relative h-full rounded-2xl p-6 lg:p-8 ${
                  plan.popular
                    ? "bg-gradient-to-b from-space-500/20 to-cosmic-500/10 border-2 border-space-500/50"
                    : "bg-white/5 border border-white/10 hover:border-white/20"
                } transition-all duration-300`}
              >
                {/* Popular Badge */}
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1.5 bg-gradient-to-r from-space-500 to-cosmic-500 text-white text-xs font-bold rounded-full shadow-lg">
                      POPULAR
                    </span>
                  </div>
                )}

                {/* Plan Header */}
                <div className="text-center mb-8">
                  <div className={`w-14 h-14 mx-auto rounded-xl bg-gradient-to-br ${
                    plan.popular ? "from-space-500 to-cosmic-500" : "from-white/10 to-white/5"
                  } flex items-center justify-center mb-4`}>
                    <plan.icon className={`w-7 h-7 ${plan.popular ? "text-white" : "text-white/60"}`} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {language === "es" ? plan.name : plan.nameEn}
                  </h3>
                  <p className="text-sm text-white/50 mb-4">
                    {language === "es" ? plan.description : plan.descriptionEn}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-white">{plan.price}</span>
                    <span className="text-white/40 text-sm">{language === "es" ? plan.period : plan.periodEn}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {(language === "es" ? plan.features : plan.featuresEn).map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                        plan.popular ? "text-space-400" : "text-white/40"
                      }`} />
                      <span className="text-sm text-white/70">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? "bg-gradient-to-r from-space-500 to-cosmic-500 text-white hover:shadow-lg hover:shadow-space-500/25"
                      : "bg-white/5 text-white border border-white/10 hover:bg-white/10"
                  }`}
                >
                  {t("pricingButton") as string}
                </motion.button>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>

        {/* Conditions */}
        <ScrollReveal delay={0.3}>
          <p className="text-center text-xs text-white/30 mt-8">
            {t("pricingConditions") as string} — {t("pricingConditionsText") as string}
          </p>
        </ScrollReveal>
      </div>
    </section>
  );
}
