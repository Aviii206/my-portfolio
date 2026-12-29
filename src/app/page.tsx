import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { education, experience } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a
        href="#about"
        className="sr-only z-60 rounded bg-white px-4 py-3 text-black focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Timeline id="education" title="Education" entries={education} className="pt-28 pb-16 wide:pt-[168px]" />
        <Timeline id="experience" title="Experience" entries={experience} className="pt-24 pb-28" />
        <Skills />
        <Projects />
        <Contact />
      </main>
    </>
  );
}
