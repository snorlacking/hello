"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const experiences = [
  {
    icon: Rocket,
    title: "Senior Full-Stack Engineer",
    company: "TechVentures Inc.",
    period: "2023 — Present",
    description:
      "Led development of a SaaS platform serving 50k+ users. Architected microservices and mentored a team of 4 engineers.",
  },
  {
    icon: Briefcase,
    title: "Full-Stack Developer",
    company: "Creative Digital Agency",
    period: "2021 — 2023",
    description:
      "Built award-winning marketing sites and web apps for Fortune 500 clients using React, Next.js, and headless CMS.",
  },
  {
    icon: GraduationCap,
    title: "B.S. Computer Science",
    company: "State University",
    period: "2017 — 2021",
    description:
      "Focused on software engineering and human-computer interaction. Dean's List, ACM chapter president.",
  },
];

type ExperienceProps = {
  className?: string;
};

export function Experience({ className }: ExperienceProps) {
  return (
    <section id="experience" className={cn("px-6 py-24", className)}>
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experience
          </h2>
          <p className="mt-3 text-white/60">
            My journey through engineering, design, and leadership.
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-violet-500/50 via-white/10 to-transparent" />

          <div className="space-y-8">
            {experiences.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{
                  delay: index * 0.1,
                  stiffness: 300,
                  damping: 20,
                }}
                className="relative pl-16"
              >
                <div className="absolute left-3.5 top-1 flex size-5 items-center justify-center rounded-full border border-violet-500/50 bg-background">
                  <div className="size-2 rounded-full bg-violet-400" />
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-10 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                        <item.icon className="size-5 text-violet-400" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-white/60">{item.company}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-sm text-white/40">
                      {item.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
