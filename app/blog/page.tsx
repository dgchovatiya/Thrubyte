import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogs } from "@/lib/site";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Short, opinionated writing about AI, automation, and the patterns we keep seeing when AI meets real businesses."
};

export default function BlogIndexPage() {
  const [featured, ...rest] = blogs;
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="container-x mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Insights</span>
          <h1 className="section-title mt-5">
            Notes from the <span className="text-gradient">build floor.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            Practical, opinionated writing about how AI is actually changing the
            way businesses operate — when it works, when it doesn&apos;t, and what
            to do next.
          </p>
        </div>
      </section>

      <section className="relative pb-12">
        <div className="container-x">
          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group relative grid overflow-hidden rounded-3xl border border-white/10 bg-ink-900/40 transition hover:border-white/20 md:grid-cols-2"
          >
            <div
              className={`relative flex h-64 items-center justify-center bg-gradient-to-br ${featured.cover.gradient} md:h-auto`}
            >
              <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
              <span className="relative font-display text-8xl">{featured.cover.emoji}</span>
              <span className="absolute left-5 top-5 rounded-full bg-black/40 px-3 py-1 text-[11px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
                Featured · {featured.category}
              </span>
            </div>
            <div className="flex flex-col justify-center p-10">
              <h2 className="font-display text-3xl font-semibold text-white transition group-hover:text-brand-200 sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-4 text-base text-slate-300">{featured.excerpt}</p>
              <div className="mt-6 flex items-center justify-between text-xs text-slate-400">
                <span>{featured.date}</span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3" />
                  {featured.readTime}
                </span>
              </div>
              <div className="mt-6 inline-flex items-center gap-1.5 text-sm text-white">
                Read article
                <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      <section className="relative pb-24">
        <div className="container-x">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-ink-900/40 transition hover:border-white/20 hover:bg-ink-900/70"
              >
                <div
                  className={`relative flex h-40 items-center justify-center bg-gradient-to-br ${post.cover.gradient}`}
                >
                  <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
                  <span className="relative font-display text-5xl">{post.cover.emoji}</span>
                  <span className="absolute left-4 top-4 rounded-full bg-black/40 px-2.5 py-1 text-[11px] font-medium uppercase tracking-widest text-white backdrop-blur-sm">
                    {post.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <h3 className="font-display text-xl font-semibold text-white transition group-hover:text-brand-200">
                    {post.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
                    {post.excerpt}
                  </p>
                  <div className="mt-auto flex items-center justify-between border-t border-white/5 pt-4 text-xs text-slate-400">
                    <span>{post.date}</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3 w-3" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
