import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Work from "@/components/Work";
import Process from "@/components/Process";
import StackMarquee from "@/components/StackMarquee";
import About from "@/components/About";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Work />
      <Process />
      <StackMarquee />
      <About />
      <Blog />
      <Testimonials />
      <CTA />
    </>
  );
}
