import type { Metadata } from "next";
import Work from "@/components/Work";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects shipped by Thrubyte — AI copilots, product platforms, and engineering rescues."
};

export default function WorkPage() {
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="container-x mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Selected work</span>
          <h1 className="section-title mt-5">
            Products that <span className="text-gradient">actually shipped.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            A snapshot of the systems we&apos;ve built and continue to operate for
            partners across legal, fintech, healthtech, and marketing.
          </p>
        </div>
      </section>
      <Work />
      <Testimonials />
      <CTA />
    </>
  );
}
