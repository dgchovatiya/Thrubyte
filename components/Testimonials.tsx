"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "@/lib/site";

export default function Testimonials() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Trusted by builders</span>
          <h2 className="section-title mt-5">
            Words from the <span className="text-gradient">teams we partner with.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex flex-col rounded-3xl border border-white/10 bg-ink-900/40 p-7"
            >
              <Quote className="h-7 w-7 text-brand-400/60" />
              <blockquote className="mt-5 text-base leading-relaxed text-slate-200">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-7 border-t border-white/5 pt-5">
                <div className="font-medium text-white">{t.name}</div>
                <div className="text-xs text-slate-400">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
