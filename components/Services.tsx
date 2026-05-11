"use client";

import { motion } from "framer-motion";
import {
  Sparkles,
  Globe,
  Rocket,
  Wrench,
  Cloud,
  Wand2,
  type LucideIcon
} from "lucide-react";
import { services } from "@/lib/site";
import { cn } from "@/lib/cn";

const ICONS: Record<string, LucideIcon> = {
  Sparkles,
  Globe,
  Rocket,
  Wrench,
  Cloud,
  Wand2
};

const ACCENT: Record<string, string> = {
  cyan: "from-brand-400/20 via-brand-500/10 to-transparent",
  violet: "from-accent-500/25 via-accent-600/10 to-transparent",
  emerald: "from-emerald-400/20 via-emerald-500/10 to-transparent",
  amber: "from-amber-400/20 via-amber-500/10 to-transparent",
  pink: "from-pink-400/25 via-pink-500/10 to-transparent"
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
            One studio. <span className="text-gradient">Six disciplines.</span>
          </h2>
          <p className="mt-5 text-lg text-slate-300">
            We don&apos;t hand off between specialists. The same small team takes
            your idea from sketch to shipped, then keeps shipping.
          </p>
        </div>

        <div className="mt-16 grid auto-rows-[1fr] grid-cols-1 gap-5 md:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Sparkles;
            const accent = service.accent ?? "cyan";
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className={cn(
                  "group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-900/40 p-7 transition-colors hover:border-white/20",
                  service.span === "2" && "md:col-span-2"
                )}
              >
                {/* Accent glow */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    "bg-gradient-to-br",
                    ACCENT[accent]
                  )}
                />
                {/* Animated border light */}
                <div
                  className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "conic-gradient(from 90deg at 50% 50%, transparent, rgba(34,211,238,0.35), transparent 60%)",
                    WebkitMask:
                      "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    padding: "1px"
                  }}
                />

                <div className="relative flex h-full flex-col">
                  <div
                    className={cn(
                      "mb-6 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 ring-1",
                      ICON_RING[accent]
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <h3 className="font-display text-xl font-semibold text-white sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {service.bullets.map((b) => (
                      <li
                        key={b}
                        className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300"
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
      </div>
    </section>
  );
}
