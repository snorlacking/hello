import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-background">
      <Hero />
      <Projects />
      <Skills />
      <Experience />
      <Contact />

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-white/40">
        <p>Built with Next.js, Framer Motion & Tailwind CSS</p>
      </footer>
    </main>
  );
}
