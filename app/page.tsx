import { Schibsted_Grotesk } from "next/font/google";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Education from "@/components/sections/Education";
import About from "@/components/sections/About";
import BlogSection from "@/components/sections/BlogSection";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import HomeMain from "@/components/HomeMain";
import "./portfolio.css";

const schibsted = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], display: "swap" });

export default function Home() {
  return (
    <HomeMain className={`home ${schibsted.className}`}>
      <Hero />
      <Projects />
      <Experience />
      <Education />
      <About />
      <BlogSection />
      <Contact />
      <Footer />
    </HomeMain>
  );
}
