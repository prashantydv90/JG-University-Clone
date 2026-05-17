"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Smartphone,
  Globe2,
  Lightbulb,
  GraduationCap,
  Award,
} from "lucide-react";
import { features } from "@/lib/data";

const iconMap = {
  Building2,
  Smartphone,
  Globe2,
  Lightbulb,
  GraduationCap,
  Award,
} as const;

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden py-24 sm:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950" />
      <motion.div
        className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-gold-400/50 to-transparent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-gold-400">
            Why Choose Us
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Built for the Future of Learning
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/60">
            Everything you need to thrive — from cutting-edge technology to
            global opportunities and expert mentorship.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ scale: 1.02 }}
                className="group rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:border-gold-400/30 hover:bg-white/10"
              >
                <div className="mb-4 inline-flex rounded-xl bg-gold-400/10 p-3 transition-colors group-hover:bg-gold-400/20">
                  <Icon className="h-6 w-6 text-gold-400" />
                </div>
                <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
