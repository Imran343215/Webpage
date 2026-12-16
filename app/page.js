import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import Services from "@/components/Services";
import Industries from "@/components/Industries";
import Showcase from "@/components/Showcase";
import Pillars from "@/components/Pillars";
import TextReveal from "@/components/TextReveal";
import PageEffects from "@/components/PageEffects";
import WhyUs from "@/components/WhyUs";
import Process from "@/components/Process";
import About from "@/components/About";
import StudioTeam from "@/components/StudioTeam";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import TechOrbit from "@/components/TechOrbit";
import CodeDemo from "@/components/CodeDemo";
import Pricing from "@/components/Pricing";
import Chatbot from "@/components/Chatbot";
import TrustStrip from "@/components/TrustStrip";
import Quality from "@/components/Quality";
import Compare from "@/components/Compare";
import OurPromise from "@/components/Promise";
import Planner from "@/components/Planner";

export default function Home() {
  return (
    <>
      <PageEffects />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <TrustStrip />
        <TextReveal />
        <Pillars />
        <Services />
        <Stats />
        <Industries />
        <TechOrbit />
        <CodeDemo />
        <Showcase />
        <Quality />
        <Compare />
        <WhyUs />
        <Process />
        <OurPromise />
        <About />
        <StudioTeam />
        <Planner />
        <Pricing />
        <Testimonials />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}
