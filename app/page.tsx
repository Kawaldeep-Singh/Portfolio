import { Stage } from "@/components/canvas/Stage";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { About } from "@/components/About";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";

export default function HomePage() {
  return (
    <>
      <Stage />
      <main className="relative z-10">
        <Hero />
        <Skills />
        <About />
        <Projects />
        <Experience />
        <Services />
        <Contact />
      </main>
    </>
  );
}
