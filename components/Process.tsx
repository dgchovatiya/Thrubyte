"use client";

import { motion } from "framer-motion";
import { process } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">How we work</span>
          <h2 className="section-title mt-5">
            A pace that respects <span className="text-gradient">your business.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            No theatre. Weekly increments, demoed live, with real production code
            you can ship.
          </p>
        </div>

        <div className="relative mt-16">
          {/* Connector line */}
          <div
            aria-hidden
            className="absolute left-0 right-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-white/15 to-transparent md:block"
          />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-5">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="relative"
              >
                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-2xl border border-white/10 bg-ink-900/70 backdrop-blur-sm md:mx-0">
                  <span className="font-display text-3xl font-semibold text-gradient">
                    {p.step}
                  </span>
                </div>
                <h3 className="mt-5 text-center font-display text-xl font-semibold text-white md:text-left">
                  {p.title}
                </h3>
                <p className="mt-2 text-center text-sm leading-relaxed text-slate-300/80 md:text-left">
                  {p.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
