"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Play } from "lucide-react";
import { stats } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-24 sm:pt-36 sm:pb-32">
      {/* Generated hero background image */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-cover bg-center opacity-80 mask-fade-b"
        style={{ backgroundImage: "url(/bg-hero.svg)" }}
      />

      {/* Animated blobs on top of the image for depth */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-[12%] h-72 w-72 rounded-full bg-brand-500/20 blur-3xl animate-blob" />
        <div
          className="absolute right-[6%] top-[22%] h-80 w-80 rounded-full bg-accent-500/20 blur-3xl animate-blob"
          style={{ animationDelay: "-6s" }}
        />
        <div
          className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pink-500/10 blur-3xl animate-blob"
          style={{ animationDelay: "-12s" }}
        />
      </div>

      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mx-auto flex max-w-4xl flex-col items-center text-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="chip mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-400" />
            </span>
            Available for Q3 projects
            <span className="text-slate-500">·</span>
            <Sparkles className="h-3 w-3 text-brand-300" />
          </motion.div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl">
            We build the{" "}
            <span className="text-gradient">digital systems</span>
            <br className="hidden sm:block" />
            modern businesses run on.
          </h1>

          <p className="mt-7 max-w-2xl text-lg text-slate-300 sm:text-xl">
            Thrubyte is a product-first studio. We design, build, and operate AI
            platforms, web products, and the engineering backbone that keeps
            them shipping.
          </p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
            <Link href="/#contact" className="btn-primary group">
              Start a project
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </Link>
            <Link href="/#work" className="btn-ghost">
              <Play className="h-3.5 w-3.5" />
              See our work
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid w-full grid-cols-2 gap-6 border-y border-white/5 py-8 sm:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-semibold text-white sm:text-4xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-slate-500">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
