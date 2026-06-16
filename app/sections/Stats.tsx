"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Briefcase, Heart, Users, Clock } from "lucide-react";
import ScrollReveal from "@/app/components/ScrollReveal";

interface StatItem {
  icon: typeof Briefcase;
  number: string;
  label: string;
  labelEn: string;
  suffix?: string;
}

const stats: StatItem[] = [
  { icon: Briefcase, number: "250", suffix: "+", label: "Proyectos Completados", labelEn: "Projects Completed" },
  { icon: Heart, number: "98", suffix: "%", label: "Satisfacci\u00f3n del Cliente", labelEn: "Client Satisfaction" },
  { icon: Users, number: "50", suffix: "+", label: "Miembros del Equipo", labelEn: "Team Members" },
  { icon: Clock, number: "24/7", label: "Soporte Disponible", labelEn: "Support Available" },
];

function AnimatedCounter({ target, suffix = "" }: { target: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });
  const numericTarget = parseInt(target.replace(/\D/g, "")) || 0;

  useEffect(() => {
    if (!isInView) return;

    const duration = 2000;
    const steps = 60;
    const increment = numericTarget / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= numericTarget) {
        setCount(numericTarget);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [isInView, numericTarget]);

  if (target === "24/7") {
    return <span ref={ref}>24/7</span>;
  }

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="relative py-20 lg:py-28">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Nuestro Impacto en{" "}
            <span className="text-gradient">N\u00fameros</span>
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <ScrollReveal key={stat.label} delay={index * 0.1}>
              <motion.div
                whileHover={{ y: -4, scale: 1.02 }}
                className="group relative p-6 lg:p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-space-500/30 transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 mx-auto rounded-xl bg-gradient-to-br from-space-500/20 to-cosmic-500/20 flex items-center justify-center mb-4 group-hover:from-space-500/30 group-hover:to-cosmic-500/30 transition-colors">
                  <stat.icon className="w-6 h-6 text-space-400" />
                </div>
                <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                  <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                </div>
                <p className="text-sm text-white/50">{stat.label}</p>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
