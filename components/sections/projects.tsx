"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { Code2, ExternalLink } from "lucide-react";
import { MouseEvent } from "react";
import { cn } from "@/lib/utils";

const projects = [
  {
    title: "Neural Canvas",
    description: "AI-powered design tool with real-time collaboration.",
    tags: ["Next.js", "OpenAI", "WebSockets"],
    span: "md:col-span-2 md:row-span-2",
    gradient: "from-violet-600/20 to-fuchsia-600/20",
  },
  {
    title: "Pulse Analytics",
    description: "Real-time dashboard for product metrics.",
    tags: ["React", "D3.js", "PostgreSQL"],
    span: "md:col-span-1",
    gradient: "from-cyan-600/20 to-blue-600/20",
  },
  {
    title: "Echo Commerce",
    description: "Headless e-commerce with sub-100ms checkout.",
    tags: ["Stripe", "Redis", "GraphQL"],
    span: "md:col-span-1",
    gradient: "from-emerald-600/20 to-teal-600/20",
  },
  {
    title: "Orbit Social",
    description: "Decentralized social platform prototype.",
    tags: ["Solidity", "IPFS", "React Native"],
    span: "md:col-span-2",
    gradient: "from-orange-600/20 to-rose-600/20",
  },
];

type ProjectsProps = {
  className?: string;
};

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const { left, top } = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - left);
    mouseY.set(event.clientY - top);
  };

  const background = useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(139,92,246,0.15), transparent 80%)`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ stiffness: 300, damping: 20 }}
      onMouseMove={handleMouseMove}
      className={cn(
        "group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm",
        project.span,
      )}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background }}
      />

      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br opacity-50",
          project.gradient,
        )}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <p className="mt-2 text-sm text-white/60">{project.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-xs text-white/70"
              >
                {tag}
              </span>
            ))}
          </div>
          <div className="flex gap-2 opacity-0 transition-opacity group-hover:opacity-100">
            <button
              type="button"
              aria-label="View on GitHub"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Code2 className="size-4" />
            </button>
            <button
              type="button"
              aria-label="View live demo"
              className="rounded-lg border border-white/10 bg-white/5 p-2 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <ExternalLink className="size-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects({ className }: ProjectsProps) {
  return (
    <section id="projects" className={cn("px-6 py-24", className)}>
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Selected Projects
          </h2>
          <p className="mt-3 text-white/60">
            A curated collection of work spanning product, design, and
            engineering.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
