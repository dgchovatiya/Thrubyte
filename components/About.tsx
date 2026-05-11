"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Layers, Zap, ShieldCheck } from "lucide-react";

const reasons = [
  {
    icon: Layers,
    title: "Senior, not handed-off",
    body: "Every project is staffed with engineers who've shipped to production for years. No junior swap-ins after the SOW signs."
  },
  {
    icon: Zap,
    title: "Bias toward shipping",
    body: "We define the smallest valuable bet, ship in weeks, and measure. Strategy that doesn't ship is theatre."
  },
  {
    icon: ShieldCheck,
    title: "Operate what we build",
    body: "Software is a living thing. We own the deployment, observability, and the first 30 days of metrics — not just the handover."
  },
  {
    icon: CheckCircle2,
    title: "Outcomes, not deliverables",
    body: "Tied to your goal: signups, conversion, NPS, cycle time. If it doesn't move the metric, we won't build it."
  }
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-14 md:grid-cols-12 md:gap-20">
          <div className="md:col-span-5">
            <span className="section-eyebrow">Why Thrubyte</span>
            <h2 className="section-title mt-5">
              A small studio that <span className="text-gradient">ships big.</span>
            </h2>
            <p className="mt-5 text-lg text-slate-300">
              We&apos;re a tight, senior team that pairs strategic product thinking
              with the engineering muscle to actually ship it. We pick a few
              partners a year and we go deep.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <Stat value="40+" label="Products in production" />
              <Stat value="8 yrs" label="Avg. engineer experience" />
              <Stat value="< 7d" label="From kickoff to first ship" />
              <Stat value="94%" label="Client retention" />
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {reasons.map((r, i) => (
                <motion.div
                  key={r.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 p-6 transition-all hover:border-white/20 hover:bg-ink-900/70"
                >
                  <r.icon className="h-6 w-6 text-brand-300" />
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {r.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300/80">
                    {r.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="font-display text-2xl font-semibold text-white">{value}</div>
      <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">
        {label}
      </div>
    </div>
  );
}
