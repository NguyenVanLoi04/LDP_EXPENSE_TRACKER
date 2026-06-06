"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-32 pb-20 overflow-hidden bg-zinc-50">
      {/* Background Blobs */}
      <motion.div
        className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-emerald-200/40 blur-3xl"
        animate={{
          borderRadius: ["40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 60% 40% 50%", "40% 60% 70% 30% / 40% 50% 60% 50%"],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-lime-200/40 blur-3xl"
        animate={{
          borderRadius: ["60% 40% 30% 70% / 50% 60% 40% 50%", "40% 60% 70% 30% / 40% 50% 60% 50%", "60% 40% 30% 70% / 50% 60% 40% 50%"],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />

      <div className="container mx-auto px-6 relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Text Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-zinc-900 mb-6">
                Take Control of <br />
                <span className="bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-500">
                  Your Money
                </span>
              </h1>
              <p className="text-xl text-zinc-600 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Track your income and expenses effortlessly with powerful
                insights. Build healthy financial habits with ExpenseFlow.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="h-14 px-8 text-lg bg-linear-to-r from-emerald-600 to-lime-500 hover:opacity-90 shadow-lg shadow-emerald-200"
                  >
                    Download App
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    variant="outline"
                    className="h-14 px-8 text-lg border-2"
                  >
                    Get it on iOS
                  </Button>
                </motion.div>
              </div>
            </motion.div>

            {/* Stats / Trust */}
            <motion.div
              className="mt-12 flex items-center justify-center lg:justify-start gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <div>
                <p className="text-2xl font-bold text-zinc-900">50k+</p>
                <p className="text-sm text-zinc-500">Active Users</p>
              </div>
              <div className="w-px h-8 bg-zinc-200" />
              <div>
                <p className="text-2xl font-bold text-zinc-900">4.9/5</p>
                <p className="text-sm text-zinc-500">User Rating</p>
              </div>
            </motion.div>
          </div>

          {/* Illustration */}
          <motion.div
            className="flex-1 relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative z-10 w-full aspect-square max-w-150 mx-auto">
              <div className="absolute inset-0 bg-linear-to-br from-emerald-600 to-lime-500 rounded-3xl opacity-10 blur-2xl -rotate-6 scale-95" />
              <Image
                src="/images/hero_mobile.png"
                alt="Expense Tracker App"
                width={700}
                height={700}
                className="rounded-3xl shadow-2xl border border-white/50"
                priority
              />
            </div>

            {/* Floating Elements (Decorative) */}
            <motion.div
              className="absolute -top-6 -right-6 p-4 bg-white rounded-2xl shadow-xl z-20 hidden md:block"
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
            >
              <div className="w-12 h-12 bg-lime-100 rounded-lg flex items-center justify-center text-lime-600 mb-2">
                <ArrowRight className="-rotate-45" />
              </div>
              <p className="text-xs font-semibold text-zinc-500">Income Up</p>
              <p className="text-lg font-bold">12.5%</p>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -left-6 p-4 bg-white rounded-2xl shadow-xl z-20 hidden md:block"
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4, delay: 0.5 }}
            >
              <p className="text-xs font-semibold text-zinc-500 mb-2">
                Monthly Budget
              </p>
              <div className="w-32 h-2 bg-zinc-100 rounded-full overflow-hidden">
                <div className="w-2/3 h-full bg-emerald-600" />
              </div>
              <p className="text-xs mt-2 text-right font-medium">65% used</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
