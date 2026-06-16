"use client";

import { motion } from "framer-motion";
import { Send, Phone, Mail, MapPin, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

const countries = [
  "Estados Unidos", "Reino Unido", "Canad\u00e1", "Australia", "Alemania", "Francia",
  "Italia", "Brasil", "Espa\u00f1a", "M\u00e9xico", "Argentina", "Colombia",
  "Chile", "Per\u00fa", "Venezuela", "Ecuador", "Uruguay", "Panam\u00e1",
  "Costa Rica", "Otro",
];

const countriesEn = [
  "United States", "United Kingdom", "Canada", "Australia", "Germany", "France",
  "Italy", "Brazil", "Spain", "Mexico", "Argentina", "Colombia",
  "Chile", "Peru", "Venezuela", "Ecuador", "Uruguay", "Panama",
  "Costa Rica", "Other",
];

export default function Contact() {
  const { t, language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-space-500/10 border border-space-500/20 text-space-400 text-sm font-medium mb-6">
            Contacto
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight max-w-3xl mx-auto">
            Env\u00edanos un Mensaje Sobre las{" "}
            <span className="text-gradient">Necesidades</span> de tu Sitio Web
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            {t("contactDescription") as string}
          </p>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact Info */}
          <ScrollReveal direction="left" className="lg:col-span-2">
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center">
                    <Phone className="w-5 h-5 text-space-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">{t("contactPhoneLabel") as string}</p>
                    <p className="text-white font-medium">{t("contactPhone") as string}</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-space-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">Email</p>
                    <p className="text-white font-medium">info@spacecatweb.com</p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-space-400" />
                  </div>
                  <div>
                    <p className="text-white/50 text-sm">WhatsApp</p>
                    <p className="text-white font-medium">+58 424-3529962</p>
                  </div>
                </div>
              </div>

              {/* Social proof */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-space-500/10 to-cosmic-500/10 border border-space-500/20">
                <p className="text-white/70 text-sm mb-3">
                  "Respuesta garantizada en menos de 24 horas"
                </p>
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-2">
                    {["SJ", "MC", "AG", "DL"].map((initials) => (
                      <div
                        key={initials}
                        className="w-8 h-8 rounded-full bg-gradient-to-br from-space-500 to-cosmic-500 flex items-center justify-center text-white text-xs font-bold border-2 border-black"
                      >
                        {initials}
                      </div>
                    ))}
                  </div>
                  <span className="text-white/50 text-xs">+250 clientes satisfechos</span>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Contact Form */}
          <ScrollReveal direction="right" className="lg:col-span-3">
            <div className="relative p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-space-500 to-cosmic-500 flex items-center justify-center mb-4">
                    <Send className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">\u00a1Mensaje Enviado!</h3>
                  <p className="text-white/60">Nos pondremos en contacto contigo pronto.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-white/70 mb-2">{t("formName") as string}</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-space-500/50 focus:ring-1 focus:ring-space-500/50 transition-all"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/70 mb-2">{t("formEmail") as string}</label>
                      <input
                        type="email"
                        required
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-space-500/50 focus:ring-1 focus:ring-space-500/50 transition-all"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-white/70 mb-2">{t("formWhatsapp") as string}</label>
                      <input
                        type="tel"
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-space-500/50 focus:ring-1 focus:ring-space-500/50 transition-all"
                        placeholder="+58 424-3529962"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/70 mb-2">{t("formCountry") as string}</label>
                      <select className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-space-500/50 focus:ring-1 focus:ring-space-500/50 transition-all appearance-none cursor-pointer">
                        <option value="" className="bg-black">{t("countrySelect") as string}</option>
                        {(language === "es" ? countries : countriesEn).map((country) => (
                          <option key={country} value={country} className="bg-black">{country}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-white/70 mb-2">{t("formMessage") as string}</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-space-500/50 focus:ring-1 focus:ring-space-500/50 transition-all resize-none"
                      placeholder="Cu\u00e9ntanos sobre tu proyecto..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-gradient-to-r from-space-500 to-cosmic-500 text-white font-semibold rounded-xl hover:shadow-lg hover:shadow-space-500/25 transition-shadow disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        {t("formSubmit") as string}
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
