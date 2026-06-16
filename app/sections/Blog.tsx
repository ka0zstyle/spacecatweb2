"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Tag } from "lucide-react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const blogPosts = [
  {
    title: "Tendencias de Dise\u00f1o Web 2026: Lo que viene",
    titleEn: "Web Design Trends 2026: What's Coming",
    excerpt: "Descubre las \u00faltimas tendencias en dise\u00f1o web que dominar\u00e1n el pr\u00f3ximo a\u00f1o, desde IA generativa hasta experiencias inmersivas.",
    excerptEn: "Discover the latest web design trends that will dominate next year, from generative AI to immersive experiences.",
    date: "15 Ene 2026",
    category: "Dise\u00f1o",
    categoryEn: "Design",
    featured: true,
    color: "from-space-500 to-orange-400",
  },
  {
    title: "SEO en 2026: Estrategias que Funcionan",
    titleEn: "SEO in 2026: Strategies That Work",
    excerpt: "Las mejores pr\u00e1cticas de SEO para posicionar tu sitio web en los motores de b\u00fasqueda este a\u00f1o.",
    excerptEn: "The best SEO practices to rank your website in search engines this year.",
    date: "10 Ene 2026",
    category: "SEO",
    categoryEn: "SEO",
    featured: false,
    color: "from-cosmic-500 to-blue-400",
  },
  {
    title: "E-Commerce: C\u00f3mo Aumentar tus Ventas",
    titleEn: "E-Commerce: How to Increase Your Sales",
    excerpt: "Consejos pr\u00e1cticos para optimizar tu tienda online y aumentar las conversiones.",
    excerptEn: "Practical tips to optimize your online store and increase conversions.",
    date: "5 Ene 2026",
    category: "E-Commerce",
    categoryEn: "E-Commerce",
    featured: false,
    color: "from-purple-500 to-pink-400",
  },
];

export default function Blog() {
  const { t, language } = useLanguage();
  const featuredPost = blogPosts.find((p) => p.featured);
  const otherPosts = blogPosts.filter((p) => !p.featured);

  return (
    <section id="blog" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 text-sm font-medium mb-6">
            Blog
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Descubre lo que es{" "}
            <span className="text-gradient">Tendencia</span> en Nuestras \u00daltimas Noticias
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Featured Post */}
          {featuredPost && (
            <ScrollReveal>
              <motion.div
                whileHover={{ y: -4 }}
                className="group relative h-full rounded-2xl overflow-hidden bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${featuredPost.color} opacity-5 group-hover:opacity-10 transition-opacity`} />

                <div className="relative p-8 lg:p-10 h-full flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`px-3 py-1 rounded-full bg-gradient-to-r ${featuredPost.color} text-white text-xs font-medium`}>
                      {t("blogFeaturedLabel") as string}
                    </span>
                    <span className="flex items-center gap-1.5 text-white/40 text-xs">
                      <Calendar className="w-3 h-3" />
                      {featuredPost.date}
                    </span>
                  </div>

                  <h3 className="text-2xl lg:text-3xl font-bold text-white mb-4 group-hover:text-space-400 transition-colors">
                    {language === "es" ? featuredPost.title : featuredPost.titleEn}
                  </h3>
                  <p className="text-white/50 leading-relaxed mb-6 flex-grow">
                    {language === "es" ? featuredPost.excerpt : featuredPost.excerptEn}
                  </p>

                  <motion.button
                    whileHover={{ x: 4 }}
                    className="inline-flex items-center gap-2 text-space-400 hover:text-space-300 transition-colors text-sm font-medium"
                  >
                    {t("blogReadMore") as string}
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            </ScrollReveal>
          )}

          {/* Other Posts */}
          <div className="space-y-6">
            {otherPosts.map((post, index) => (
              <ScrollReveal key={post.title} delay={index * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all duration-300"
                >
                  <div className={`absolute inset-0 bg-gradient-to-br ${post.color} opacity-0 group-hover:opacity-[0.03] rounded-2xl transition-opacity pointer-events-none`} />

                  <div className="relative flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${post.color} flex items-center justify-center flex-shrink-0`}>
                      <Tag className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-white/40 text-xs">{post.date}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 text-white/40 text-xs">
                          {language === "es" ? post.category : post.categoryEn}
                        </span>
                      </div>
                      <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-space-400 transition-colors">
                        {language === "es" ? post.title : post.titleEn}
                      </h4>
                      <p className="text-sm text-white/50 leading-relaxed">
                        {language === "es" ? post.excerpt : post.excerptEn}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/20 group-hover:text-space-400 group-hover:translate-x-1 transition-all flex-shrink-0 mt-1" />
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
