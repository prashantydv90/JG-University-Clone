"use client";

import { motion } from "framer-motion";
import { ArrowRight, Mail, Phone } from "lucide-react";

export default function CTA() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-navy-900 px-8 py-16 sm:px-16 sm:py-20"
        >
          <motion.div
            className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 6, repeat: Infinity }}
          />
          <motion.div
            className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-teal-500/10 blur-3xl"
            animate={{ scale: [1.2, 1, 1.2] }}
            transition={{ duration: 8, repeat: Infinity }}
          />

          <div className="relative grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
                Ready to Begin Your Journey?
              </h2>
              <p className="mt-4 text-lg text-white/70">
                Take the first step toward a future-ready career. Admissions
                are open for the upcoming academic session.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="mailto:admissions@jguni.in"
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-400 to-gold-500 px-8 py-4 font-semibold text-navy-950 shadow-lg transition-all hover:brightness-110"
                >
                  Apply for Admission
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="tel:+917940000000"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <Phone className="h-5 w-5" />
                  Call Admissions
                </a>
              </div>
            </div>

            <motion.form
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8"
              onSubmit={(e) => e.preventDefault()}
            >
              <h3 className="text-lg font-semibold text-white">Request Information</h3>
              <p className="mt-1 text-sm text-white/60">
                Fill in your details and we&apos;ll get back to you.
              </p>
              <motion.div className="mt-6 space-y-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 outline-none transition-colors focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30"
                />
                <select
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white/80 outline-none transition-colors focus:border-gold-400/50 focus:ring-1 focus:ring-gold-400/30"
                  defaultValue=""
                >
                  <option value="" disabled className="bg-navy-900">
                    Select Program
                  </option>
                  <option value="mba" className="bg-navy-900">MBA</option>
                  <option value="bba" className="bg-navy-900">BBA / B.Com</option>
                  <option value="bca" className="bg-navy-900">BCA / MCA</option>
                  <option value="btech" className="bg-navy-900">B.Tech</option>
                  <option value="other" className="bg-navy-900">Other</option>
                </select>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-white py-3.5 font-semibold text-navy-900 transition-colors hover:bg-gold-400"
                >
                  Submit Inquiry
                </button>
              </motion.div>
              <p className="mt-4 flex items-center gap-2 text-xs text-white/50">
                <Mail className="h-3.5 w-3.5" />
                admissions@jguni.in
              </p>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
