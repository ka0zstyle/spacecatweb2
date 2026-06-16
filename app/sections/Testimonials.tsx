"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const testimonials = [
  {
    text: "SpaceCatWeb transform\u00f3 nuestra presencia online. Su equipo entreg\u00f3 un sitio web impresionante que representa perfectamente nuestra marca.",
    textEn: "SpaceCatWeb transformed our online presence. Their team delivered an impressive website that perfectly represents our brand.",
    author: "Sarah Johnson",
    company: "CEO Startup Tecnol\u00f3gica",
    companyEn: "CEO Tech Startup",
    rating: 5,
    avatar: "SJ",
    color: "from-space-500 to-orange-400",
  },
  {
    text: "Profesionales, receptivos y orientados a resultados. Nuestras ventas de e-commerce aumentaron un 150% despu\u00e9s de su trabajo de optimizaci\u00f3n.",
    textEn: "Professional, responsive, and results-oriented. Our e-commerce sales increased 150% after their optimization work.",
    author: "Michael Chen",
    company: "Director E-Commerce",
    companyEn: "E-Commerce Director",
    rating: 5,
    avatar: "MC",
    color: "from-cosmic-500 to-blue-400",
  },
  {
    text: "El equipo de SpaceCatWeb super\u00f3 todas nuestras expectativas. Su atenci\u00f3n al detalle y creatividad son incomparables.",
    textEn: "The SpaceCatWeb team exceeded all our expectations. Their attention to detail and creativity are unmatched.",
    author: "Ana Garc\u00eda",
    company: "Fundadora de Moda Digital",
    companyEn: "Digital Fashion Founder",
    rating: 5,
    avatar: "AG",
    color: "from-purple-500 to-pink-400",
  },
];

export default function Testimonials() {
  const { t, language } = useLanguage();

  return (
    <section id="testimonials" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-sm font-medium mb-6">
            Testimonios
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Lo que Nuestros{" "}
            <span className="text-gradient">Clientes</span> Dicen de Nosotros
          </h2>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={testimonial.author} delay={index * 0.15}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="group relative h-full p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                {/* Quote Icon */}
                <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                  <Quote className="w-12 h-12 text-space-400" />
                </div>

                {/* Rating */}
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Text */}
                <p className="text-white/70 leading-relaxed mb-6 text-sm">
                  "{language === "es" ? testimonial.text : testimonial.textEn}"
                </p>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${testimonial.color} flex items-center justify-center`}>
                    <span className="text-white text-sm font-bold">{testimonial.avatar}</span>
                  </div>
                  <div>
                    <p className="text-white font-medium text-sm">{testimonial.author}</p>
                    <p className="text-white/40 text-xs">{language === "es" ? testimonial.company : testimonial.companyEn}</p>
                  </div>
                </div>

                {/* Hover glow */}
                <div className={`absolute inset-0 bg-gradient-to-br ${testimonial.color} opacity-0 group-hover:opacity-[0.03] rounded-2xl transition-opacity pointer-events-none`} />
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
