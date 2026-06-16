import StarField from "@/app/components/StarField";
import Navbar from "@/app/components/Navbar";
import ChatWidget from "@/app/components/ChatWidget";
import Hero from "@/app/sections/Hero";
import About from "@/app/sections/About";
import Services from "@/app/sections/Services";
import Portfolio from "@/app/sections/Portfolio";
import Pricing from "@/app/sections/Pricing";
import Testimonials from "@/app/sections/Testimonials";
import Stats from "@/app/sections/Stats";
import FAQ from "@/app/sections/FAQ";
import Blog from "@/app/sections/Blog";
import Contact from "@/app/sections/Contact";
import Footer from "@/app/sections/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#0a0a1a] text-white overflow-x-hidden">
      <StarField />
      <Navbar />

      <div className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Portfolio />
        <Pricing />
        <Testimonials />
        <Stats />
        <FAQ />
        <Blog />
        <Contact />
        <Footer />
      </div>

      <ChatWidget />
    </main>
  );
}
