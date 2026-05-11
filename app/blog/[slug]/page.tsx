import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock, ArrowUpRight } from "lucide-react";
import { blogs } from "@/lib/site";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return blogs.map((b) => ({ slug: b.slug }));
}

export function generateMetadata({ params }: { params: Params }): Metadata {
  const post = blogs.find((b) => b.slug === params.slug);
  if (!post) return { title: "Article not found" };
  return {
    title: post.title,
    description: post.excerpt
  };
}

export default function BlogPostPage({ params }: { params: Params }) {
  const post = blogs.find((b) => b.slug === params.slug);
  if (!post) return notFound();

  const others = blogs.filter((b) => b.slug !== post.slug).slice(0, 3);

  return (
    <article className="relative pt-32 pb-24">
      <div className="container-x mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          All articles
        </Link>

        <header className="mt-8">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 uppercase tracking-widest text-slate-300">
              {post.category}
            </span>
            <span>{post.date}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3 w-3" />
              {post.readTime}
            </span>
          </div>
          <h1 className="mt-5 font-display text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg text-slate-300">{post.excerpt}</p>
        </header>

        <div
          className={`mt-10 flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br ${post.cover.gradient}`}
        >
          <div className="absolute inset-0 bg-noise opacity-30 mix-blend-overlay" />
          <span className="font-display text-8xl">{post.cover.emoji}</span>
        </div>

        <div className="mt-12 space-y-8">
          {post.body.map((section, i) => (
            <section key={i}>
              {section.heading && (
                <h2 className="font-display text-2xl font-semibold text-white">
                  {section.heading}
                </h2>
              )}
              <p
                className={`${section.heading ? "mt-3" : ""} text-[17px] leading-[1.75] text-slate-300`}
              >
                {section.text}
              </p>
            </section>
          ))}
        </div>

        <footer className="mt-16 rounded-3xl border border-white/10 bg-ink-900/40 p-7">
          <p className="text-xs uppercase tracking-widest text-slate-500">
            Written by
          </p>
          <p className="mt-2 font-display text-lg font-semibold text-white">
            {post.author}
          </p>
          <p className="mt-1 text-sm text-slate-400">
            We design, build, and operate AI systems for businesses that want
            results, not headlines.
          </p>
          <Link
            href="/#contact"
            className="mt-5 inline-flex items-center gap-1.5 text-sm text-brand-300 hover:text-white"
          >
            Talk to us about your AI roadmap
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </footer>
      </div>

      {/* More articles */}
      <section className="container-x mt-24">
        <h3 className="font-display text-2xl font-semibold text-white">
          Keep reading
        </h3>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {others.map((p) => (
            <Link
              key={p.slug}
              href={`/blog/${p.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-ink-900/40 transition hover:border-white/20"
            >
              <div
                className={`flex h-32 items-center justify-center bg-gradient-to-br ${p.cover.gradient}`}
              >
                <span className="font-display text-4xl">{p.cover.emoji}</span>
              </div>
              <div className="p-5">
                <p className="text-[11px] uppercase tracking-widest text-slate-400">
                  {p.category}
                </p>
                <h4 className="mt-2 font-display text-base font-semibold text-white transition group-hover:text-brand-200">
                  {p.title}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
