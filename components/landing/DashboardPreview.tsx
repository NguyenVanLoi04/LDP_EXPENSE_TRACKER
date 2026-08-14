"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export const DashboardPreview = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const rotateX = useTransform(scrollYProgress, [0, 0.5], [20, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

  return (
    <section
      ref={containerRef}
      className="py-32 bg-background perspective-1000 overflow-hidden relative"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-background to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight"
          >
            A mobile app built for <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400">
              Personal Power
            </span>
          </motion.h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto font-light">
            Experience the most powerful way to manage your finances on the go.
            Everything you need, at your fingertips.
          </p>
        </div>

        <motion.div
          style={{ rotateX, scale, opacity }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glowing Aura Behind Dashboard */}
          <div className="absolute inset-0 bg-primary/20 rounded-[2rem] blur-[100px] -translate-y-4 scale-95" />

          {/* Premium Browser/App Window */}
          <div className="relative bg-zinc-900/60 backdrop-blur-xl rounded-[2.5rem] shadow-2xl border border-white/10 p-4 overflow-hidden">
            <div className="w-full h-auto rounded-[2rem] overflow-hidden border border-white/5 relative">
              <Image
                src="/images/preview_mobile.png"
                alt="ExpenseFlow App Screens"
                width={1200}
                height={800}
                className="w-full h-auto opacity-90 mix-blend-screen"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-b from-transparent via-transparent to-background/50" />
            </div>
          </div>

          {/* Floaters (Icons/Graphs) - Premium Glassmorphic */}
          <motion.div
            className="absolute -top-10 -right-10 w-56 h-56 glass-card p-6 rounded-3xl hidden lg:flex flex-col justify-between border border-white/20 bg-black/40"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
          >
            <div className="flex justify-between items-center">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Total Savings</p>
              <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            </div>
            <p className="text-3xl font-bold text-foreground text-glow">$12,490</p>
            <div className="flex gap-2 items-end h-16 w-full mt-4">
              {[4, 7, 5, 8, 6, 9].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-linear-to-t from-primary/80 to-teal-400 rounded-sm relative overflow-hidden group"
                  style={{ height: `${h * 10}%` }}
                >
                  <div className="absolute inset-0 bg-white/20 -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute -bottom-10 -left-10 w-56 glass-card p-6 rounded-3xl hidden lg:block border border-white/20 bg-black/40"
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 7, delay: 1, ease: "easeInOut" }}
          >
            <p className="text-xs font-bold text-muted-foreground mb-6 uppercase tracking-wider">
              Top Categories
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-primary shadow-[0_0_10px_rgba(var(--color-primary),0.8)]" />
                <p className="text-sm font-medium text-foreground">Food & Dining</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-teal-400 shadow-[0_0_10px_rgba(45,212,191,0.8)]" />
                <p className="text-sm font-medium text-foreground">Housing</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-lime-400 shadow-[0_0_10px_rgba(163,230,53,0.8)]" />
                <p className="text-sm font-medium text-foreground">Investments</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
