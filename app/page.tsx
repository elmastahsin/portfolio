import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import Certifications from "@/components/sections/Certifications";
import BlogSection from "@/components/sections/BlogSection";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import "./portfolio.css";

export default function Home() {
  return (
    <div className="portfolio flex grow flex-col">
      <Navbar />
      <main className="grow">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Education />
        <Certifications />
        <BlogSection />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
