import type { Metadata } from "next";
import About from "@/components/About";
import Process from "@/components/Process";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "About",
  description:
    "Thrubyte is a senior, product-first studio that designs, builds, and operates digital systems for ambitious businesses."
};

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="container-x mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">About</span>
          <h1 className="section-title mt-5">
            Senior team. <span className="text-gradient">Honest engineering.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            We&apos;re builders who&apos;d rather ship one thing exceptionally than
            five things half-way. Here&apos;s how we operate and what we believe.
          </p>
        </div>
      </section>
      <About />
      <Process />
      <CTA />
    </>
  );
}
