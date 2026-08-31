"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Gamepad2, Swords } from "lucide-react";
import { useState } from "react";
import { player, projects } from "@/lib/site-data";
import { cn } from "@/lib/utils";

type Tab = "home" | "projects";

const tabs: { id: Tab; label: string; icon: typeof Gamepad2 }[] = [
  { id: "home", label: "Home", icon: Gamepad2 },
  { id: "projects", label: "Projects", icon: Swords },
];

function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between font-pixel text-[10px] uppercase tracking-wider text-emerald-300/80">
        <span>{label}</span>
        <span>{value}</span>
      </div>
      <div className="h-3 overflow-hidden border-2 border-emerald-900 bg-emerald-950">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="h-full bg-gradient-to-r from-emerald-400 to-lime-300"
        />
      </div>
    </div>
  );
}

function HomeTab() {
  const xpPercent = Math.round((player.xp / player.xpToNext) * 100);

  return (
    <motion.div
      key="home"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ stiffness: 300, damping: 20 }}
      className="space-y-6"
    >
      <div className="flex flex-wrap items-start justify-between gap-4 border-b-4 border-emerald-800 pb-4">
        <div>
          <p className="font-pixel text-[10px] uppercase tracking-widest text-emerald-400/70">
            Player Profile
          </p>
          <h1 className="mt-2 font-pixel text-xl text-lime-200 sm:text-2xl">
            {player.name}
          </h1>
          <p className="mt-1 font-pixel text-xs text-emerald-300/80">
            {player.title}
          </p>
        </div>
        <div className="text-right">
          <p className="font-pixel text-xs text-amber-300">LVL {player.level}</p>
          <p className="mt-1 font-pixel text-[10px] text-emerald-400/60">
            XP {player.xp}/{player.xpToNext}
          </p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="h-4 overflow-hidden border-2 border-amber-900 bg-amber-950">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${xpPercent}%` }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="h-full bg-gradient-to-r from-amber-400 to-yellow-300"
          />
        </div>
      </div>

      <div className="space-y-3 rounded border-4 border-emerald-800 bg-emerald-950/50 p-4">
        <p className="font-pixel text-[10px] uppercase tracking-widest text-emerald-400">
          Stats
        </p>
        {player.stats.map((stat) => (
          <StatBar key={stat.label} label={stat.label} value={stat.value} />
        ))}
      </div>

      <div className="relative rounded border-4 border-emerald-800 bg-black/40 p-4">
        <div className="absolute -top-3 left-3 bg-[#0a1a0f] px-2 font-pixel text-[10px] uppercase tracking-widest text-lime-300">
          Dialogue
        </div>
        <p className="font-pixel text-xs leading-7 text-emerald-100/90">
          <span className="text-lime-300">&gt;</span> {player.bio}
        </p>
      </div>
    </motion.div>
  );
}

function ProjectsTab() {
  return (
    <motion.div
      key="projects"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ stiffness: 300, damping: 20 }}
      className="space-y-4"
    >
      <div className="border-b-4 border-emerald-800 pb-4">
        <p className="font-pixel text-[10px] uppercase tracking-widest text-emerald-400/70">
          Quest Log
        </p>
        <h2 className="mt-2 font-pixel text-lg text-lime-200">All Projects</h2>
      </div>

      <div className="space-y-3">
        {projects.map((project, index) => (
          <motion.article
            key={project.id}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.08, stiffness: 300, damping: 20 }}
            className="group rounded border-4 border-emerald-800 bg-emerald-950/40 p-4 transition-colors hover:border-lime-400/60 hover:bg-emerald-950/70"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-pixel text-sm text-lime-200">
                    {project.name}
                  </h3>
                  <span
                    className={cn(
                      "rounded px-2 py-0.5 font-pixel text-[8px] uppercase",
                      project.status === "completed"
                        ? "bg-lime-400/20 text-lime-300"
                        : "bg-amber-400/20 text-amber-300",
                    )}
                  >
                    {project.status === "completed" ? "Cleared" : "Active"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-emerald-100/70">
                  {project.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-emerald-700 px-2 py-0.5 font-pixel text-[8px] uppercase text-emerald-300/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              {project.href && (
                <a
                  href={project.href}
                  aria-label={`Open ${project.name}`}
                  className="shrink-0 border-2 border-emerald-700 p-2 text-emerald-300 transition-colors group-hover:border-lime-400 group-hover:text-lime-300"
                >
                  <ExternalLink className="size-4" />
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  );
}

export function GameSite() {
  const [activeTab, setActiveTab] = useState<Tab>("home");

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#07120b] px-4 py-10">
      <div className="scanlines pointer-events-none fixed inset-0 opacity-[0.04]" />

      <div className="relative w-full max-w-lg">
        <div className="mb-4 text-center">
          <p className="font-pixel text-[10px] uppercase tracking-[0.3em] text-emerald-500/60">
            Press Start
          </p>
        </div>

        <div className="rounded-lg border-4 border-emerald-700 bg-[#0a1a0f] p-1 shadow-[0_0_40px_rgba(52,211,153,0.15)]">
          <div className="rounded border-4 border-emerald-900 bg-[#0d2218] p-5 sm:p-6">
            <AnimatePresence mode="wait">
              {activeTab === "home" ? <HomeTab /> : <ProjectsTab />}
            </AnimatePresence>

            <nav className="mt-8 grid grid-cols-2 gap-2 border-t-4 border-emerald-800 pt-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{ stiffness: 300, damping: 20 }}
                    className={cn(
                      "flex items-center justify-center gap-2 border-4 px-3 py-3 font-pixel text-[10px] uppercase tracking-wider transition-colors",
                      isActive
                        ? "border-lime-400 bg-lime-400/10 text-lime-300"
                        : "border-emerald-800 bg-emerald-950/50 text-emerald-400/70 hover:border-emerald-600 hover:text-emerald-300",
                    )}
                  >
                    <Icon className="size-3.5" />
                    {tab.label}
                  </motion.button>
                );
              })}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
