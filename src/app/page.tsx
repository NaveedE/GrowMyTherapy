import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LifeSection from "@/components/LifeSection";
import Specialties from "@/components/Specialties";
import SectionOne from "@/components/SectionOne";
import About from "@/components/About";
import Process from "@/components/Process";
import FAQ from "@/components/FAQ";
import Background from "@/components/Background";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Office from "@/components/Office";


export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <LifeSection />
      <Specialties />
      <SectionOne />
      <About />
      <Process />
      <FAQ />
      <Background />
      <Office />
      <CTA />
      <Footer />
    </>
  );
}
