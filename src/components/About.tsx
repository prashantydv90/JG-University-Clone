"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MapPin } from "lucide-react";

const highlights = [
  "Sponsored by ASIA Charitable Trust — educating since 1965",
  "Experiential learning with real industry use-cases",
  "Capstone projects & cross-cultural internships",
  "AI-powered mobile app with virtual labs",
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <motion.div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-gold-400/20 to-teal-500/20 blur-2xl"
              animate={{ opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 4, repeat: Infinity }}
            />
            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-8 sm:p-12">
              <div className="mb-6 flex items-center gap-2 text-gold-400">
                <MapPin className="h-5 w-5" />
                <span className="text-sm font-medium">Ahmedabad, Gujarat</span>
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl">
                Where Tradition Meets Innovation
              </h3>
              <p className="mt-4 text-white/70 leading-relaxed">
                JG University is a UGC-approved, tech-driven institution built for
                the leaders of tomorrow. Our immersive programs blend academic
                rigor with hands-on industry experience.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { num: "15+", label: "Programs" },
                  { num: "100+", label: "Faculty" },
                  { num: "10K+", label: "Students" },
                  { num: "95%", label: "Placement Rate" },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-center"
                  >
                    <p className="text-2xl font-bold text-gold-400">{item.num}</p>
                    <p className="text-sm text-white/60">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold uppercase tracking-widest text-teal-500">
              About Us
            </span>
            <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-navy-900 sm:text-4xl lg:text-5xl">
              Empowering Students for a{" "}
              <span className="text-gradient">Dynamic World</span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Backed by decades of educational excellence through the ASIA
              Charitable Trust, JG University delivers programs designed with
              direct input from industry leaders. We focus on employability,
              emerging technology, and the soft skills that set you apart.
            </p>
            <ul className="mt-8 space-y-4">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-teal-500" />
                  <span className="text-gray-700">{item}</span>
                </motion.li>
              ))}
            </ul>
            <a
              href="#programs"
              className="mt-10 inline-flex items-center gap-2 rounded-full bg-navy-900 px-8 py-4 text-sm font-semibold text-white transition-all hover:bg-navy-800 hover:shadow-lg"
            >
              View All Programs
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
