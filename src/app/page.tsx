import Hero from "@/components/sections/Hero";
import ServicePillars from "@/components/sections/ServicePillars";
import About from "@/components/sections/About";
import Portfolio from "@/components/sections/Portfolio";
import WhyUs from "@/components/sections/WhyUs";
import CtaBand from "@/components/sections/CtaBand";
import ContactSection from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicePillars />
      <About />
      <Portfolio />
      <WhyUs />
      <CtaBand />
      <ContactSection />
    </>
  );
}
