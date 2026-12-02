import Hero from "@/components/sections/Hero";
import TechMarquee from "@/components/sections/TechMarquee";
import Showcase from "@/components/sections/Showcase";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import SignOff from "@/components/sections/SignOff";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <TechMarquee />
      <About />
      <Experience />
      <Skills />
      <Education />
      <SignOff />
      <Contact />
    </>
  );
}
