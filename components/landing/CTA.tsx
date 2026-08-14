"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="relative rounded-[3rem] bg-zinc-900 border border-white/10 py-24 px-10 text-center text-foreground shadow-2xl overflow-hidden glass-card group"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated Background Orbs inside CTA */}
          <motion.div
            className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none transition-opacity duration-700 group-hover:opacity-100 opacity-60"
            animate={{
              x: ["-50%", "-30%", "-50%"],
              y: ["-50%", "-30%", "-50%"],
              scale: [1, 1.2, 1],
            }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-teal-500/20 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2 pointer-events-none transition-opacity duration-700 group-hover:opacity-100 opacity-60"
            animate={{
              x: ["50%", "30%", "50%"],
              y: ["50%", "30%", "50%"],
              scale: [1, 1.3, 1],
            }}
            transition={{ repeat: Infinity, duration: 12, delay: 1, ease: "easeInOut" }}
          />

          <div className="relative z-10 max-w-4xl mx-auto">
            <h2 className="text-5xl lg:text-7xl font-extrabold mb-8 tracking-tight">
              Ready to take control of <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400">your financial future?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed font-light">
              Join 50,000+ people who are managing their personal finances the
              smarter way with ExpenseFlow. Start your premium experience today.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative group/btn">
                <motion.div
                  className="absolute inset-0 bg-primary rounded-full blur-xl opacity-40 group-hover/btn:opacity-80 transition-opacity duration-300"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <Button
                  size="lg"
                  className="h-16 px-12 text-xl font-bold bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 rounded-full shadow-[0_0_20px_rgba(var(--color-primary),0.5)] border-0 relative z-10 overflow-hidden"
                >
                  <span className="relative z-10 flex items-center">
                    Get Started Free <ChevronRight className="ml-2 h-6 w-6" />
                  </span>
                  <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
