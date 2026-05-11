"use client";

import { stack } from "@/lib/site";

export default function StackMarquee() {
  const items = [...stack, ...stack];
  return (
    <section className="relative py-20">
      <div className="container-x">
        <p className="text-center text-xs uppercase tracking-[0.22em] text-slate-500">
          The toolkit we ship with
        </p>
      </div>

      <div className="mt-8 overflow-hidden mask-fade-x">
        <div className="flex w-max animate-marquee items-center gap-12 px-8">
          {items.map((tech, i) => (
            <span
              key={i}
              className="select-none font-display text-xl text-slate-400/80 transition-colors hover:text-white sm:text-2xl"
            >
              {tech}
              <span className="ml-12 text-slate-700">/</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
