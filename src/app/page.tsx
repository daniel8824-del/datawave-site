import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import CodeShowcase from "@/components/CodeShowcase";
import Integrations from "@/components/Integrations";
import Benefits from "@/components/Benefits";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import YouTube from "@/components/YouTube";
import Projects from "@/components/Projects";
import Stats from "@/components/Stats";
import Process from "@/components/Process";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import { WaveDivider } from "@/components/WaveDivider";

export default function Home() {
  return (
    <main id="main-content" className="relative">
      <Navbar />
      <Hero />

      <Services />

      <CodeShowcase />

      <WaveDivider variant="sharp" color="#F5F0EB" />
      <Integrations />

      <Benefits />

      <Testimonial />

      <About />

      <WaveDivider variant="gentle" color="#F5F0EB" />
      <YouTube />

      <Projects />

      <Stats />

      <Process />

      <CTA />

      <Footer />
    </main>
  );
}
