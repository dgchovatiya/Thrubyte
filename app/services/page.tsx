import type { Metadata } from "next";
import Services from "@/components/Services";
import StackMarquee from "@/components/StackMarquee";
import Process from "@/components/Process";
import CTA from "@/components/CTA";

export const metadata: Metadata = {
  title: "Services",
  description:
    "AI development, web development, product engineering, maintenance, cloud, and design — all under one studio roof."
};

export default function ServicesPage() {
  return (
    <>
      <section className="relative pt-32 pb-12">
        <div className="container-x mx-auto max-w-3xl text-center">
          <span className="section-eyebrow">Services</span>
          <h1 className="section-title mt-5">
            Six disciplines. <span className="text-gradient">One studio.</span>
          </h1>
          <p className="mt-5 text-lg text-slate-300">
            We bundle the people, skills, and patience to take an idea from a
            blank canvas to a product your customers love.
          </p>
        </div>
      </section>
      <Services />
      <Process />
      <StackMarquee />
      <CTA />
    </>
  );
}
