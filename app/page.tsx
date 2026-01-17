'use client';
import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import CTA from "@/components/home/CTA";
import Footer from "@/components/home/Footer";
import Hero from "@/components/home/Hero";
import Navbar from "@/components/home/Navbar";
import Projects from "@/components/home/Projects";
import Resume from "@/components/home/Resume";
import Services from "@/components/home/Services";
import Skills from "@/components/home/Skills";
import Stats from "@/components/home/Stats";


export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <Resume />
      <Services />
      <Skills />
      <Projects />
      {/* <Stats /> */}
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}