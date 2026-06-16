"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import type { Language } from "@/app/types";

type Translations = Record<string, string | string[]>;

const es: Translations = {
  // Meta
  metaTitle: "SpaceCatWeb - Desarrollo Web Profesional y Soluciones Digitales",
  metaDescription: "SpaceCatWeb crea sitios web de alto rendimiento, tiendas online y estrategias SEO que hacen crecer tu negocio. Desde $400. Soporte bilingüe EN/ES.",

  // Nav
  navHome: "Inicio",
  navAbout: "Nosotros",
  navServices: "Servicios",
  navPortfolio: "Portafolio",
  navPricing: "Precios",
  navTestimonials: "Testimonios",
  navBlog: "Blog",
  navContact: "Contacto",
  navContactNow: "Contactar Ahora",

  // Hero
  heroWelcome: "Bienvenido a SpaceCatWeb",
  heroTitle: "Creamos Experiencias Digitales y Soluciones Web",
  heroDescription: "Transformamos tus ideas en poderosas soluciones digitales. Desde sitios web personalizados hasta estrategias completas de marketing digital, entregamos excelencia.",
  heroCta: "Iniciar Proyecto",
  heroScroll: "Descubre más",

  // About
  aboutTitle: "Servicios Profesionales de Desarrollo Web",
  aboutDescription: "Somos un equipo apasionado de desarrolladores, diseñadores y estrategas digitales dedicados a crear experiencias web excepcionales que impulsan el crecimiento de tu negocio.",
  aboutFeature1: "Desarrollo Web Personalizado",
  aboutFeature2: "E-Commerce de Alto Rendimiento",
  aboutFeature3: "SEO y Marketing Digital",
  aboutFeature4: "Soporte 24/7",

  // Services
  servicesTitle: "Haz crecer tu sitio web con nuestros servicios Expertos y Soluciones",
  servicesDescription: "SpaceCatWeb entrega soluciones web integrales alineadas a tus metas de negocio. Desde discovery estratégico hasta optimización continua, lanzamos experiencias que escalan.",
  service1Title: "Desarrollo Web",
  service1Desc: "Sitios web personalizados con stacks modernos, arquitectura enfocada en conversión y UX responsive.",
  service2Title: "Soluciones E-Commerce",
  service2Desc: "Ecosistemas de comercio con pagos seguros, automatización de fulfillment y tableros de conversión.",
  service3Title: "Optimización SEO",
  service3Desc: "SEO técnico, experimentación on-page y pipelines analíticos que elevan tu posicionamiento y revenue.",
  service4Title: "Marketing Digital",
  service4Desc: "Campañas de rendimiento full-funnel, journeys automatizados y growth loops hechos a la medida.",
  servicesHighlightTitle: "Cada proyecto incluye",
  servicesHighlightIntro: "Trabajamos contigo paso a paso para crear un sitio web que funcione perfectamente y cumpla tus objetivos.",
  servicesHighlightCta: "Descubre cómo funciona",
  highlight1Title: "Planificación Inicial",
  highlight1Desc: "Reuniones para entender tu negocio, definir objetivos y crear un plan claro del proyecto.",
  highlight2Title: "Desarrollo Rápido",
  highlight2Desc: "Creamos tu sitio web en etapas, mostrándote avances paso por paso para tu aprobación.",
  highlight3Title: "Soporte Continuo",
  highlight3Desc: "Ayuda después del lanzamiento, actualizaciones y mejoras para mantener tu sitio funcionando bien.",

  // Portfolio
  portfolioTitle: "Mira lo que nuestra Agencia Ofrece y lo que Brindamos",
  portfolioItem1Title: "Sitios Web Corporativos",
  portfolioItem1Desc: "Páginas web profesionales para empresas con diseño moderno y fácil navegación.",
  portfolioItem2Title: "Tiendas en Línea",
  portfolioItem2Desc: "Tiendas virtuales completas con carrito de compras y sistema de pagos seguro.",
  portfolioItem3Title: "Páginas de Servicios",
  portfolioItem3Desc: "Sitios web para profesionales y negocios de servicios con formularios de contacto.",
  portfolioItem4Title: "Portafolios Digitales",
  portfolioItem4Desc: "Galerías y portafolios para mostrar tu trabajo, productos o proyectos.",
  portfolioCta: "Explorar proyecto",

  // Pricing
  pricingTitle: "Elige tu Plan Perfecto",
  pricingSubtitle: "Opciones de precios flexibles diseñadas para empresas de todos los tamaños",
  pricingPlan1Name: "Paquete 1",
  pricingPlan1Price: "$400",
  pricingPlan1Period: "Pago único",
  pricingPlan2Name: "Paquete 2",
  pricingPlan2Price: "$700",
  pricingPlan2Period: "Pago único",
  pricingPlan3Name: "Paquete 3",
  pricingPlan3Price: "$1,200",
  pricingPlan3Period: "Pago único",
  pricingButton: "Comenzar",
  pricingConditions: "Ciertas condiciones aplican",
  pricingConditionsText: "El cliente crea sus cuentas en las plataformas de pago, los costos adicionales por este servicio NO ESTÁN INCLUIDOS EN LA CREACIÓN DEL SITIO por ser contratos externos",
  pricingBadgePopular: "Popular",

  // Payment
  paymentTitle: "Comienza tu Proyecto con Solo $100",
  paymentSubtitle: "Paga el resto cuando tu proyecto esté finalizado y estés contento",
  paymentDescription: "Queremos que te sientas seguro con tu inversión. Por eso, solo necesitas $100 para comenzar tu proyecto. El pago final lo realizas cuando veas tu sitio web terminado y estés completamente satisfecho con el resultado.",
  paymentFeature1: "Solo $100 para iniciar",
  paymentFeature2: "Pago final al completar",
  paymentFeature3: "Sin riesgos para ti",
  paymentCta: "Iniciar mi Proyecto",

  // Testimonials
  testimonialsTitle: "Lo que Nuestros Clientes Dicen de Nosotros",
  testimonial1Text: "SpaceCatWeb transformó nuestra presencia online. Su equipo entregó un sitio web impresionante que representa perfectamente nuestra marca.",
  testimonial1Author: "Sarah Johnson",
  testimonial1Company: "CEO Startup Tecnológica",
  testimonial2Text: "Profesionales, receptivos y orientados a resultados. Nuestras ventas de e-commerce aumentaron un 150% después de su trabajo de optimización.",
  testimonial2Author: "Michael Chen",
  testimonial2Company: "Director E-Commerce",

  // Stats
  statsTitle: "Nuestro Impacto en Números",
  stat1Number: "250+",
  stat1Label: "Proyectos Completados",
  stat2Number: "98%",
  stat2Label: "Satisfacción del Cliente",
  stat3Number: "50+",
  stat3Label: "Miembros del Equipo",
  stat4Number: "24/7",
  stat4Label: "Soporte Disponible",

  // FAQ
  faqTitle: "Preguntas Frecuentes",
  faq1Question: "¿Cuánto tiempo toma construir un sitio web?",
  faq1Answer: "Típicamente, un sitio web profesional toma de 2 a 6 semanas dependiendo de la complejidad y las funciones requeridas.",
  faq2Question: "¿Proporcionan soporte continuo?",
  faq2Answer: "¡Sí! Todos nuestros planes incluyen soporte, y ofrecemos paquetes de mantenimiento extendido.",
  faq3Question: "¿Pueden ayudar con SEO?",
  faq3Answer: "Absolutamente. Ofrecemos servicios SEO completos para mejorar tu posicionamiento en buscadores.",

  // Blog
  blogTitle: "Descubre lo que es Tendencia en Nuestras Últimas Noticias",
  blogFeaturedLabel: "Artículo destacado",
  blogReadMore: "Leer artículo completo",
  blogViewAll: "Ver todas las publicaciones",

  // CTA
  ctaTitle: "¿Listo para Transformar tu Presencia Digital?",
  ctaSubtitle: "Hablemos de tu proyecto y creemos algo increíble juntos",
  ctaButton: "Iniciar tu Proyecto",

  // Contact
  contactTitle: "Envíanos un Mensaje Sobre las Necesidades de tu Sitio Web",
  contactDescription: "Estamos aquí para ayudarte a dar vida a tu visión. Ponte en contacto y hablemos de tu proyecto.",
  contactPhoneLabel: "Para cualquier consulta, Llámanos:",
  contactPhone: "+58 424-3529962",
  formName: "Nombre Completo",
  formEmail: "Correo Electrónico",
  formWhatsapp: "Número de WhatsApp",
  formCountry: "País",
  formMessage: "Mensaje",
  formSubmit: "Enviar Mensaje",
  countrySelect: "Selecciona tu país",
  countryOther: "Otro",

  // Footer
  footerText: "© Copyright 2026 SpaceCatWeb. Todos los Derechos Reservados.",
  footerLinks: "Enlaces Rápidos",
  footerServices: "Servicios",
  footerContact: "Contacto",

  // Chat
  chatOnline: "Soporte en Línea",
  chatTitle: "Chat en Vivo",
  chatNameLabel: "Nombre",
  chatNamePlaceholder: "Tu nombre",
  chatEmailLabel: "Correo Electrónico",
  chatEmailPlaceholder: "tu@correo.com",
  chatStartButton: "Iniciar Chat",
  chatMessagePlaceholder: "Escribe un mensaje...",
  chatSend: "Enviar",

  // Language
  languageLabel: "Idioma",
  languageEs: "Español",
  languageEn: "English",
};

const en: Translations = {
  metaTitle: "SpaceCatWeb - Professional Web Development and Digital Solutions",
  metaDescription: "SpaceCatWeb creates high-performance websites, online stores, and SEO strategies that grow your business. From $400. Bilingual EN/ES support.",

  navHome: "Home",
  navAbout: "About",
  navServices: "Services",
  navPortfolio: "Portfolio",
  navPricing: "Pricing",
  navTestimonials: "Testimonials",
  navBlog: "Blog",
  navContact: "Contact",
  navContactNow: "Contact Now",

  heroWelcome: "Welcome to SpaceCatWeb",
  heroTitle: "We Create Digital Experiences and Web Solutions",
  heroDescription: "We transform your ideas into powerful digital solutions. From custom websites to complete digital marketing strategies, we deliver excellence.",
  heroCta: "Start Project",
  heroScroll: "Discover more",

  aboutTitle: "Professional Web Development Services",
  aboutDescription: "We are a passionate team of developers, designers, and digital strategists dedicated to creating exceptional web experiences that drive your business growth.",
  aboutFeature1: "Custom Web Development",
  aboutFeature2: "High-Performance E-Commerce",
  aboutFeature3: "SEO and Digital Marketing",
  aboutFeature4: "24/7 Support",

  servicesTitle: "Grow Your Website with our Expert Services and Solutions",
  servicesDescription: "SpaceCatWeb delivers comprehensive web solutions aligned with your business goals. From strategic discovery to continuous optimization, we launch experiences that scale.",
  service1Title: "Web Development",
  service1Desc: "Custom websites with modern stacks, conversion-focused architecture, and responsive UX.",
  service2Title: "E-Commerce Solutions",
  service2Desc: "Commerce ecosystems with secure payments, fulfillment automation, and conversion dashboards.",
  service3Title: "SEO Optimization",
  service3Desc: "Technical SEO, on-page experimentation, and analytical pipelines that elevate your ranking and revenue.",
  service4Title: "Digital Marketing",
  service4Desc: "Full-funnel performance campaigns, automated journeys, and custom growth loops.",
  servicesHighlightTitle: "Every project includes",
  servicesHighlightIntro: "We work with you step by step to create a website that works perfectly and meets your objectives.",
  servicesHighlightCta: "Discover how it works",
  highlight1Title: "Initial Planning",
  highlight1Desc: "Meetings to understand your business, define objectives, and create a clear project plan.",
  highlight2Title: "Rapid Development",
  highlight2Desc: "We build your website in stages, showing you progress step by step for your approval.",
  highlight3Title: "Continuous Support",
  highlight3Desc: "Post-launch help, updates, and improvements to keep your site running smoothly.",

  portfolioTitle: "See What Our Agency Offers and What We Provide",
  portfolioItem1Title: "Corporate Websites",
  portfolioItem1Desc: "Professional web pages for companies with modern design and easy navigation.",
  portfolioItem2Title: "Online Stores",
  portfolioItem2Desc: "Complete virtual stores with shopping cart and secure payment system.",
  portfolioItem3Title: "Service Pages",
  portfolioItem3Desc: "Websites for professionals and service businesses with contact forms.",
  portfolioItem4Title: "Digital Portfolios",
  portfolioItem4Desc: "Galleries and portfolios to showcase your work, products, or projects.",
  portfolioCta: "Explore project",

  pricingTitle: "Choose Your Perfect Plan",
  pricingSubtitle: "Flexible pricing options designed for businesses of all sizes",
  pricingPlan1Name: "Package 1",
  pricingPlan1Price: "$400",
  pricingPlan1Period: "One-time payment",
  pricingPlan2Name: "Package 2",
  pricingPlan2Price: "$700",
  pricingPlan2Period: "One-time payment",
  pricingPlan3Name: "Package 3",
  pricingPlan3Price: "$1,200",
  pricingPlan3Period: "One-time payment",
  pricingButton: "Get Started",
  pricingConditions: "Certain conditions apply",
  pricingConditionsText: "The client creates their accounts on payment platforms, additional costs for this service ARE NOT INCLUDED IN SITE CREATION as they are external contracts",
  pricingBadgePopular: "Popular",

  paymentTitle: "Start Your Project for Just $100",
  paymentSubtitle: "Pay the rest when your project is finished and you're happy",
  paymentDescription: "We want you to feel secure with your investment. That's why you only need $100 to start your project. The final payment is made when you see your finished website and are completely satisfied with the result.",
  paymentFeature1: "Only $100 to start",
  paymentFeature2: "Final payment on completion",
  paymentFeature3: "No risk for you",
  paymentCta: "Start My Project",

  testimonialsTitle: "What Our Clients Say About Us",
  testimonial1Text: "SpaceCatWeb transformed our online presence. Their team delivered an impressive website that perfectly represents our brand.",
  testimonial1Author: "Sarah Johnson",
  testimonial1Company: "CEO Tech Startup",
  testimonial2Text: "Professional, responsive, and results-oriented. Our e-commerce sales increased 150% after their optimization work.",
  testimonial2Author: "Michael Chen",
  testimonial2Company: "E-Commerce Director",

  statsTitle: "Our Impact in Numbers",
  stat1Number: "250+",
  stat1Label: "Projects Completed",
  stat2Number: "98%",
  stat2Label: "Client Satisfaction",
  stat3Number: "50+",
  stat3Label: "Team Members",
  stat4Number: "24/7",
  stat4Label: "Support Available",

  faqTitle: "Frequently Asked Questions",
  faq1Question: "How long does it take to build a website?",
  faq1Answer: "Typically, a professional website takes 2 to 6 weeks depending on complexity and required features.",
  faq2Question: "Do you provide ongoing support?",
  faq2Answer: "Yes! All our plans include support, and we offer extended maintenance packages.",
  faq3Question: "Can you help with SEO?",
  faq3Answer: "Absolutely. We offer complete SEO services to improve your search engine ranking.",

  blogTitle: "Discover What's Trending in Our Latest News",
  blogFeaturedLabel: "Featured article",
  blogReadMore: "Read full article",
  blogViewAll: "View all posts",

  ctaTitle: "Ready to Transform Your Digital Presence?",
  ctaSubtitle: "Let's talk about your project and create something amazing together",
  ctaButton: "Start Your Project",

  contactTitle: "Send Us a Message About Your Website Needs",
  contactDescription: "We're here to help bring your vision to life. Get in touch and let's talk about your project.",
  contactPhoneLabel: "For any inquiries, Call Us:",
  contactPhone: "+58 424-3529962",
  formName: "Full Name",
  formEmail: "Email Address",
  formWhatsapp: "WhatsApp Number",
  formCountry: "Country",
  formMessage: "Message",
  formSubmit: "Send Message",
  countrySelect: "Select your country",
  countryOther: "Other",

  footerText: "© Copyright 2026 SpaceCatWeb. All Rights Reserved.",
  footerLinks: "Quick Links",
  footerServices: "Services",
  footerContact: "Contact",

  chatOnline: "Support Online",
  chatTitle: "Live Chat",
  chatNameLabel: "Name",
  chatNamePlaceholder: "Your name",
  chatEmailLabel: "Email",
  chatEmailPlaceholder: "your@email.com",
  chatStartButton: "Start Chat",
  chatMessagePlaceholder: "Type a message...",
  chatSend: "Send",

  languageLabel: "Language",
  languageEs: "Spanish",
  languageEn: "English",
};

const translations = { es, en };

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string | string[];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>("es");

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, []);

  const t = useCallback(
    (key: string): string | string[] => {
      return translations[language][key] || key;
    },
    [language]
  );

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export { translations };
