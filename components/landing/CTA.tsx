"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

export const CTA = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          className="relative rounded-[3rem] bg-linear-to-br from-emerald-700 via-emerald-600 to-lime-500 py-20 px-10 text-center text-white shadow-2xl overflow-hidden"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          {/* Animated Background Orbs */}
          <motion.div
            className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"
            animate={{
              x: [0, 100, 0],
              y: [0, 50, 0],
              scale: [1, 1.2, 1],
            }}
            transition={{ repeat: Infinity, duration: 10 }}
          />
          <motion.div
            className="absolute bottom-0 right-0 w-80 h-80 bg-lime-400/20 rounded-full blur-3xl"
            animate={{
              x: [0, -100, 0],
              y: [0, -50, 0],
              scale: [1, 1.3, 1],
            }}
            transition={{ repeat: Infinity, duration: 12, delay: 1 }}
          />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl lg:text-6xl font-extrabold mb-8 tracking-tight">
              Download the app <br />
              and start tracking.
            </h2>
            <p className="text-xl text-emerald-100 mb-12 max-w-xl mx-auto leading-relaxed">
              Join 50,000+ people who are managing their personal finances the
              smarter way with ExpenseFlow.
            </p>

            <motion.div
              className="flex flex-col sm:flex-row items-center justify-center gap-6"
              whileHover={{ scale: 1.05 }}
            >
              <div className="relative">
                <motion.div
                  className="absolute inset-0 bg-white rounded-full blur-xl opacity-20"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                />
                <Button
                  size="lg"
                  className="h-16 px-12 text-xl font-bold bg-white text-emerald-600 hover:bg-zinc-100 transition-colors rounded-full shadow-lg relative z-10"
                >
                  Download Free App <ChevronRight className="ml-2 h-6 w-6" />
                </Button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
