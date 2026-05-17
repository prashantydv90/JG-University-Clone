"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold uppercase tracking-widest text-teal-500">
            Student Stories
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-display)] text-3xl font-bold text-navy-900 sm:text-4xl">
            Hear From Our Community
          </h2>
        </motion.div>

        <div className="relative mx-auto mt-16 max-w-3xl">
          <Quote className="absolute -top-4 left-0 h-12 w-12 text-gold-400/30" />

          <AnimatePresence mode="wait">
            <motion.blockquote
              key={active}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
              className="rounded-3xl border border-gray-200 bg-white p-8 shadow-lg sm:p-12"
            >
              <p className="text-lg text-gray-700 leading-relaxed sm:text-xl">
                &ldquo;{testimonials[active].quote}&rdquo;
              </p>
              <footer className="mt-8 flex items-center gap-4">
                <motion.div
                  className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-navy-900 to-navy-700 text-lg font-bold text-gold-400"
                  whileHover={{ scale: 1.05 }}
                >
                  {testimonials[active].avatar}
                </motion.div>
                <div>
                  <cite className="not-italic font-semibold text-navy-900">
                    {testimonials[active].name}
                  </cite>
                  <p className="text-sm text-gray-500">{testimonials[active].role}</p>
                </div>
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={prev}
              className="rounded-full border border-gray-200 p-3 text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <motion.div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === active ? "w-8 bg-gold-500" : "w-2 bg-gray-300"
                  }`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </motion.div>
            <button
              type="button"
              onClick={next}
              className="rounded-full border border-gray-200 p-3 text-navy-900 transition-colors hover:bg-navy-900 hover:text-white"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="mt-16 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl border border-gray-100 bg-gray-50 p-5"
            >
              <p className="text-sm text-gray-600 line-clamp-4">&ldquo;{t.quote}&rdquo;</p>
              <p className="mt-4 text-sm font-semibold text-navy-900">{t.name}</p>
              <p className="text-xs text-gray-500">{t.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
