"use client";

import confetti from "canvas-confetti";
import { motion } from "framer-motion";
import { Check, Loader2, Send } from "lucide-react";
import { FormEvent, useState } from "react";
import { cn } from "@/lib/utils";

type ContactProps = {
  className?: string;
};

type SubmitState = "idle" | "loading" | "success";

export function Contact({ className }: ContactProps) {
  const [submitState, setSubmitState] = useState<SubmitState>("idle");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitState("loading");

    await new Promise((resolve) => setTimeout(resolve, 1200));

    setSubmitState("success");
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#a78bfa", "#e879f9", "#22d3ee"],
    });

    setTimeout(() => setSubmitState("idle"), 3000);
  };

  return (
    <section id="contact" className={cn("px-6 py-24", className)}>
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Get in Touch
          </h2>
          <p className="mt-3 text-white/60">
            Have a project in mind? Let&apos;s build something great together.
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm"
        >
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-white/70">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25"
            />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-white/70">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@example.com"
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25"
            />
          </div>

          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm text-white/70"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full resize-none rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition-colors focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/25"
            />
          </div>

          <motion.button
            type="submit"
            disabled={submitState !== "idle"}
            whileHover={submitState === "idle" ? { scale: 1.02 } : undefined}
            whileTap={submitState === "idle" ? { scale: 0.98 } : undefined}
            transition={{ stiffness: 300, damping: 20 }}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm font-medium transition-colors",
              submitState === "success"
                ? "bg-emerald-500/20 text-emerald-400"
                : "bg-white text-black hover:bg-white/90",
              submitState === "loading" && "opacity-70",
            )}
          >
            {submitState === "loading" && (
              <Loader2 className="size-4 animate-spin" />
            )}
            {submitState === "success" && <Check className="size-4" />}
            {submitState === "idle" && <Send className="size-4" />}
            {submitState === "loading"
              ? "Sending..."
              : submitState === "success"
                ? "Message Sent!"
                : "Send Message"}
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
