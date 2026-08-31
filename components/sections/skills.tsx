"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const skills = [
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Python",
  "PostgreSQL",
  "GraphQL",
  "Docker",
  "AWS",
  "Figma",
  "Framer Motion",
  "Tailwind CSS",
  "Rust",
  "Go",
  "Redis",
  "Kubernetes",
];

type SkillsProps = {
  className?: string;
};

export function Skills({ className }: SkillsProps) {
  return (
    <section id="skills" className={cn("overflow-hidden py-16", className)}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mb-8 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Skills & Stack
        </h2>
        <p className="mt-3 text-white/60">
          Technologies I use to bring ideas to life.
        </p>
      </motion.div>

      <div className="relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />

        <div className="flex overflow-hidden">
          <div className="flex animate-marquee gap-4 whitespace-nowrap">
            {[...skills, ...skills].map((skill, index) => (
              <span
                key={`${skill}-${index}`}
                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-white/80 backdrop-blur-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
