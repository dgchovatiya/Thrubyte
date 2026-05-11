"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Rocket,
  Cloud,
  Wand2,
  Plus,
  type LucideIcon
} from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/cn";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  Rocket,
  Cloud,
  Wand2
};

const ACCENT: Record<string, string> = {
  cyan: "from-brand-400/25 via-brand-500/10 to-transparent",
  violet: "from-accent-500/30 via-accent-600/10 to-transparent",
  emerald: "from-emerald-400/25 via-emerald-500/10 to-transparent",
  amber: "from-amber-400/25 via-amber-500/10 to-transparent",
  pink: "from-pink-400/30 via-pink-500/10 to-transparent"
};

const ICON_RING: Record<string, string> = {
  cyan: "text-brand-300 ring-brand-400/30",
  violet: "text-accent-400 ring-accent-500/30",
  emerald: "text-emerald-300 ring-emerald-400/30",
  amber: "text-amber-300 ring-amber-400/30",
  pink: "text-pink-300 ring-pink-400/30"
};

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">What we do</span>
          <h2 className="section-title mt-5">
            Your full-spectrum <span className="text-gradient">digital partner.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            From the model layer to the marketing site — Thrubyte covers the
            entire digital stack a modern business needs. Four core practices,
            and everything in between.
          </p>
        </div>

        <div className="mt-16 grid auto-rows-[1fr] grid-cols-1 gap-5 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            const accent = service.accent ?? "cyan";
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.06 }}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/40 p-8 transition-colors hover:border-white/20"
              >
                {/* Accent glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    "bg-gradient-to-br",
                    ACCENT[accent]
                  )}
                />

                <div className="relative flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <div
                      className={cn(
                        "inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1",
                        ICON_RING[accent]
                      )}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-sm font-medium text-slate-500">
                      0{i + 1}
                    </span>
                  </div>

                  <h3 className="mt-7 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/85">
                    {service.description}
                  </p>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {service.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-slate-300"
                      >
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-3 text-sm text-slate-400"
        >
          <span className="h-px w-12 bg-white/10" />
          <span className="inline-flex items-center gap-2">
            <Plus className="h-3.5 w-3.5 text-brand-300" />
            integrations, audits, retainers & whatever else your stack needs
          </span>
          <span className="h-px w-12 bg-white/10" />
        </motion.div>
      </div>
    </section>
  );
}
