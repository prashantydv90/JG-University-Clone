"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  TrendingUp,
  Code2,
  Cpu,
  Shield,
  Scale,
  ArrowUpRight,
} from "lucide-react";
import { programs } from "@/lib/data";

const iconMap = {
  Briefcase,
  TrendingUp,
  Code2,
  Cpu,
  Shield,
  Scale,
} as const;

export default function Programs() {
  return (
    <section id="programs" className="bg-gray-50 py-24 sm:py-32">
      <motion.div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-500">
            Academic Programs
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
            Find Your Path to Success
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            Undergraduate and postgraduate programs crafted for the careers of
            tomorrow — from business and law to AI and cybersecurity.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((program, i) => {
            const Icon = iconMap[program.icon as keyof typeof iconMap];
            return (
              <motion.article
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="card-shine group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl"
              >
                <div
                  className={`mb-5 inline-flex rounded-xl bg-gradient-to-br ${program.color} p-3`}
                >
                  <Icon className="h-6 w-6 text-navy-900" />
                </div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-600">
                  {program.category}
                </span>
                <h3 className="mt-2 font-[family-name:var(--font-display)] text-xl font-bold text-navy-900">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  {program.description}
                </p>
                <a
                  href="#contact"
                  className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-navy-900 opacity-0 transition-all group-hover:opacity-100"
                >
                  Learn More
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
