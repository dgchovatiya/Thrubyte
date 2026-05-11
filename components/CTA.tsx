"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Mail } from "lucide-react";
import { site } from "@/lib/site";

export default function CTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="relative isolate overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-ink-900 via-ink-900/80 to-ink-950 px-8 py-16 sm:px-14 sm:py-24"
        >
          {/* Decorative blobs */}
          <div
            aria-hidden
            className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-brand-500/30 blur-3xl"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-32 -right-10 h-96 w-96 rounded-full bg-accent-500/30 blur-3xl"
          />
          <div aria-hidden className="absolute inset-0 grid-bg opacity-30" />

          <div className="relative grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <span className="section-eyebrow">Let&apos;s build</span>
              <h2 className="section-title mt-5 text-white">
                Have a problem worth <span className="text-gradient">building software</span> around?
              </h2>
              <p className="mt-5 max-w-xl text-lg text-slate-300">
                Tell us what you&apos;re working on. We&apos;ll come back within one
                business day with honest thoughts, scoping, and a path forward.
              </p>
            </div>

            <div className="md:col-span-5">
              <div className="flex flex-col gap-3">
                <Link
                  href={`mailto:${site.email}`}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-brand-300" />
                    <div>
                      <div className="text-sm font-medium text-white">Email us</div>
                      <div className="text-xs text-slate-400">{site.email}</div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>

                <Link
                  href="/contact"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-white/30 hover:bg-white/[0.06]"
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-accent-400" />
                    <div>
                      <div className="text-sm font-medium text-white">
                        Book a discovery call
                      </div>
                      <div className="text-xs text-slate-400">
                        30 minutes · free · no pitch
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-white" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
