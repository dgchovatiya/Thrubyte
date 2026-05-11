"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogs } from "@/lib/site";

export default function Blog() {
  // Show first 3 on the home page.
  const featured = blogs.slice(0, 3);
  return (
    <section id="blog" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="section-eyebrow">Insights</span>
            <h2 className="section-title mt-5">
              How AI is quietly <span className="text-gradient">giving teams their time back.</span>
            </h2>
            <p className="mt-4 text-lg text-slate-300">
              Short, opinionated writing about the patterns we keep seeing —
              what actually works when you put AI into a real business.
            </p>
          </div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm text-slate-300 underline-offset-4 hover:text-white hover:underline"
          >
            All articles
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          {featured.map((post, i) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/40 transition-all hover:border-white/20 hover:bg-ink-900/70"
            >
              <Link href={`/blog/${post.slug}`} className="absolute inset-0 z-10" aria-label={post.title} />

              <div
                className={`relative flex h-44 items-center justify-center bg-gradient-to-br ${post.cover.gradient}`}
              >
                <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
                <span className="relative font-display text-6xl">{post.cover.emoji}</span>
                <div className="absolute left-4 top-4">
                  <span className="rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <h3 className="font-display text-xl font-semibold text-white transition group-hover:text-brand-200">
                  {post.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
                  {post.excerpt}
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-400">
                  <span>{post.date}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {post.readTime}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
