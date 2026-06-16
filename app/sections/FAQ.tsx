"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/app/lib/translations";
import ScrollReveal from "@/app/components/ScrollReveal";

interface FAQItem {
  question: string;
  questionEn: string;
  answer: string;
  answerEn: string;
}

const faqs: FAQItem[] = [
  {
    question: "\u00bfCu\u00e1nto tiempo toma construir un sitio web?",
    questionEn: "How long does it take to build a website?",
    answer: "T\u00edpicamente, un sitio web profesional toma de 2 a 6 semanas dependiendo de la complejidad y las funciones requeridas. Proyectos simples pueden completarse en 1-2 semanas, mientras que e-commerce complejos pueden tomar hasta 8 semanas.",
    answerEn: "Typically, a professional website takes 2 to 6 weeks depending on complexity and required features. Simple projects can be completed in 1-2 weeks, while complex e-commerce sites may take up to 8 weeks.",
  },
  {
    question: "\u00bfProporcionan soporte continuo?",
    questionEn: "Do you provide ongoing support?",
    answer: "\u00a1S\u00ed! Todos nuestros planes incluyen soporte t\u00e9cnico. El Paquete 1 incluye 30 d\u00edas, el Paquete 2 incluye 90 d\u00edas, y el Paquete 3 incluye 180 d\u00edas de soporte. Adem\u00e1s, ofrecemos paquetes de mantenimiento extendido despu\u00e9s de ese per\u00edodo.",
    answerEn: "Yes! All our plans include technical support. Package 1 includes 30 days, Package 2 includes 90 days, and Package 3 includes 180 days of support. We also offer extended maintenance packages after that period.",
  },
  {
    question: "\u00bfPueden ayudar con SEO?",
    questionEn: "Can you help with SEO?",
    answer: "Absolutamente. Ofrecemos servicios SEO completos que incluyen optimizaci\u00f3n t\u00e9cnica, investigaci\u00f3n de palabras clave, optimizaci\u00f3n de contenido y monitoreo de rendimiento. El nivel de SEO var\u00eda seg\u00fan el paquete: B\u00e1sico, Avanzado o Profesional.",
    answerEn: "Absolutely. We offer complete SEO services including technical optimization, keyword research, content optimization, and performance monitoring. The SEO level varies by package: Basic, Advanced, or Professional.",
  },
  {
    question: "\u00bfQu\u00e9 incluye el dominio y hosting?",
    questionEn: "What does the domain and hosting include?",
    answer: "Todos nuestros paquetes incluyen hosting de alto rendimiento y un dominio por 1 a\u00f1o. El hosting incluye certificado SSL gratuito, backups autom\u00e1ticos diarios, y protecci\u00f3n DDoS. Despu\u00e9s del primer a\u00f1o, el dominio requiere renovaci\u00f3n anual.",
    answerEn: "All our packages include high-performance hosting and a domain for 1 year. Hosting includes free SSL certificate, daily automatic backups, and DDoS protection. After the first year, the domain requires annual renewal.",
  },
  {
    question: "\u00bfPuedo pagar en cuotas?",
    questionEn: "Can I pay in installments?",
    answer: "\u00a1Por supuesto! Solo necesitas $100 para iniciar tu proyecto. El resto del pago lo realizas cuando tu sitio web est\u00e9 terminado y est\u00e9s completamente satisfecho con el resultado. Esta es nuestra garant\u00eda de satisfacci\u00f3n.",
    answerEn: "Of course! You only need $100 to start your project. The remaining payment is made when your website is finished and you are completely satisfied with the result. This is our satisfaction guarantee.",
  },
  {
    question: "\u00bfEl sitio ser\u00e1 responsive?",
    questionEn: "Will the site be responsive?",
    answer: "S\u00ed, todos nuestros sitios web son 100% responsive y se ven perfectos en cualquier dispositivo: computadoras de escritorio, laptops, tablets y smartphones. Utilizamos dise\u00f1o mobile-first para garantizar la mejor experiencia en todos los tama\u00f1os de pantalla.",
    answerEn: "Yes, all our websites are 100% responsive and look perfect on any device: desktop computers, laptops, tablets, and smartphones. We use mobile-first design to ensure the best experience on all screen sizes.",
  },
];

function FAQItemComponent({ item, index, language }: { item: FAQItem; index: number; language: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="rounded-xl bg-white/5 border border-white/10 overflow-hidden hover:border-white/20 transition-colors"
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 lg:p-6 text-left"
      >
        <span className="text-white font-medium pr-4">
          {language === "es" ? item.question : item.questionEn}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2 }}
          className="flex-shrink-0"
        >
          <ChevronDown className="w-5 h-5 text-space-400" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div className="px-5 lg:px-6 pb-5 lg:pb-6">
              <p className="text-white/60 text-sm leading-relaxed">
                {language === "es" ? item.answer : item.answerEn}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { language } = useLanguage();

  return (
    <section id="faq" className="relative py-24 lg:py-32">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6">
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight">
            Preguntas{" "}
            <span className="text-gradient">Frecuentes</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Todo lo que necesitas saber sobre nuestros servicios
          </p>
        </ScrollReveal>

        {/* FAQ List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <FAQItemComponent key={index} item={faq} index={index} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
}
