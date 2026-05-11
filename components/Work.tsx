"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/site";

export default function Work() {
  return (
    <section id="work" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Selected work</span>
            <h2 className="section-title mt-5">
              Products that actually <span className="text-gradient">shipped.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              A few of the systems we&apos;ve designed, built, and continue to operate
              for our partners.
            </p>
          </div>
          <a
            href="/#contact"
            className="hidden text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline md:inline-flex md:items-center md:gap-1.5"
          >
            Discuss your project
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-ink-900/80 to-ink-950 p-7 transition-all hover:border-white/20"
            >
              <Link href="/#contact" aria-label={`Inquire about ${p.title}`} className="absolute inset-0 z-10" />
              {/* Number watermark */}
              <span className="pointer-events-none absolute -right-2 -top-6 select-none font-display text-[120px] font-semibold leading-none text-white/[0.03]">
                0{i + 1}
              </span>

              <div className="relative flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="chip">{p.category}</span>
                  {p.metric && (
                    <div className="text-right">
                      <div className="font-display text-xl font-semibold text-gradient">
                        {p.metric.value}
                      </div>
                      <div className="text-[10px] uppercase tracking-widest text-slate-500">
                        {p.metric.label}
                      </div>
                    </div>
                  )}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-white sm:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 max-w-prose text-sm leading-relaxed text-slate-300/80">
                  {p.blurb}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-center gap-2 text-sm text-slate-300 transition group-hover:text-white">
                  <span className="border-b border-white/10 pb-0.5 transition group-hover:border-white/40">
                    Talk to us about something similar
                  </span>
                  <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
