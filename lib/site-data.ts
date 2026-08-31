export const player = {
  name: "Your Name",
  title: "Full Stack Developer",
  level: 24,
  xp: 1840,
  xpToNext: 2000,
  bio: "Hey! I build playful web experiences. Currently leveling up my craft one project at a time.",
  stats: [
    { label: "Code", value: 80 },
    { label: "Design", value: 65 },
    { label: "Creativity", value: 72 },
  ],
};

export type Project = {
  id: string;
  name: string;
  description: string;
  tags: string[];
  href?: string;
  status: "completed" | "in-progress";
};

export const projects: Project[] = [
  {
    id: "neural-canvas",
    name: "Neural Canvas",
    description: "AI-powered design tool with real-time collaboration.",
    tags: ["Next.js", "OpenAI"],
    href: "#",
    status: "completed",
  },
  {
    id: "pulse-analytics",
    name: "Pulse Analytics",
    description: "Real-time dashboard for tracking product metrics.",
    tags: ["React", "D3.js"],
    href: "#",
    status: "completed",
  },
  {
    id: "echo-commerce",
    name: "Echo Commerce",
    description: "Headless storefront with a fast checkout flow.",
    tags: ["Stripe", "GraphQL"],
    href: "#",
    status: "in-progress",
  },
];
