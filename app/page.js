import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Showcase from "@/components/Showcase";
import Pillars from "@/components/Pillars";
import TextReveal from "@/components/TextReveal";
import PageEffects from "@/components/PageEffects";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import TechOrbit from "@/components/TechOrbit";
import CodeDemo from "@/components/CodeDemo";
import Pricing from "@/components/Pricing";

export default function Home() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <TextReveal />
        <Pillars />
        <Stats />
        <TechOrbit />
        <CodeDemo />
        <Showcase />
        <WhyUs />
        <Process />
        <About />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
