"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, TrendingUp, Sparkles } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-background">
      {/* Premium Dark Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      <motion.div
        className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/20 blur-[120px] rounded-full"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-teal-500/10 blur-[100px] rounded-full"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-primary mb-8 text-sm font-medium">
                <Sparkles className="w-4 h-4" />
                <span>The Future of Personal Finance</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tighter text-foreground mb-6 leading-[1.1]">
                Master Your <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-emerald-400 to-teal-400 text-glow">
                  Financial Destiny
                </span>
              </h1>
              <p className="text-xl text-muted-foreground mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Track income, analyze expenses, and grow your wealth with AI-powered insights. Experience the absolute pinnacle of financial tracking.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-5">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(var(--color-primary),0.3)] hover:shadow-[0_0_40px_rgba(var(--color-primary),0.5)] transition-all duration-300"
                  >
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-lg rounded-full border-white/10 hover:bg-white/5 backdrop-blur-md"
                  >
                    View Demo
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Stats / Trust */}
            <motion.div
              className="mt-16 flex items-center justify-center lg:justify-start gap-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
            >
              <div>
                <p className="text-3xl font-bold text-foreground">50k<span className="text-primary">+</span></p>
                <p className="text-sm text-muted-foreground mt-1">Active Investors</p>
              </div>
              <div className="w-px h-12 bg-white/10" />
              <div>
                <p className="text-3xl font-bold text-foreground">4.9<span className="text-primary">/5</span></p>
                <p className="text-sm text-muted-foreground mt-1">App Store Rating</p>
              </div>
            </motion.div>
          </div>

          {/* Illustration with Glassmorphism */}
          <motion.div
            className="flex-1 relative w-full"
            initial={{ opacity: 0, scale: 0.9, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative z-10 w-full aspect-square max-w-[600px] mx-auto perspective-[1000px]">
              <motion.div 
                className="w-full h-full glass-card rounded-[2.5rem] p-4 relative"
                animate={{ rotateY: [-2, 2, -2], rotateX: [2, -2, 2] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformStyle: "preserve-3d" }}
              >
                <div className="absolute inset-0 bg-linear-to-br from-primary/20 to-transparent opacity-50 rounded-[2.5rem] blur-xl -z-10" />
                <div className="w-full h-full rounded-[2rem] overflow-hidden border border-white/10 relative bg-black/40">
                  <Image
                    src="/images/hero_mobile.png"
                    alt="Expense Tracker Dashboard"
                    layout="fill"
                    objectFit="cover"
                    className="opacity-90 mix-blend-screen"
                    priority
                  />
                  {/* Overlay gradient for better blending */}
                  <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-80" />
                </div>
              </motion.div>
            </div>

            {/* Floating Glass Panels (Decorative) */}
            <motion.div
              className="absolute top-10 -left-10 p-4 glass-card rounded-2xl z-20 hidden lg:block border border-white/10"
              animate={{ y: [0, -15, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground">Portfolio Growth</p>
                  <p className="text-xl font-bold text-foreground">+24.5%</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute bottom-20 -right-4 p-5 glass-card rounded-2xl z-20 hidden lg:block border border-white/10"
              animate={{ y: [0, 15, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
            >
              <p className="text-sm font-medium text-muted-foreground mb-3">
                Monthly Savings Goal
              </p>
              <div className="w-40 h-2 bg-black/50 rounded-full overflow-hidden mb-2">
                <motion.div 
                  className="h-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: "75%" }}
                  transition={{ delay: 1.5, duration: 1.5, ease: "easeOut" }}
                />
              </div>
              <p className="text-xs text-right font-bold text-primary">75% Achieved</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
