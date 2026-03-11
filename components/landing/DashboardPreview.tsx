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
      className="py-24 bg-white perspective-1000 overflow-hidden"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold mb-4"
          >
            A mobile app built for <br />
            <span className="bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-500">
              Personal Power
            </span>
          </motion.h2>
          <p className="text-zinc-600 max-w-2xl mx-auto">
            Experience the most powerful way to manage your finances on the go.
            Everything you need, at your fingertips.
          </p>
        </div>

        <motion.div
          style={{ rotateX, scale, opacity }}
          className="relative max-w-5xl mx-auto"
        >
          {/* Glass Card Background */}
          <div className="absolute inset-0 bg-emerald-600 rounded-[2rem] blur-3xl opacity-5 -translate-y-4 scale-95" />

          <div className="relative bg-zinc-900 rounded-[2rem] shadow-2xl border border-zinc-800 p-2 overflow-hidden overflow-x-hidden">
            <Image
              src="/images/preview_mobile.png"
              alt="ExpenseFlow App Screens"
              width={1200}
              height={800}
              className="w-full h-auto rounded-[1.5rem]"
            />
          </div>

          {/* Floaters (Icons/Graphs) */}
          <motion.div
            className="absolute -top-10 -right-10 w-48 h-48 bg-white p-6 rounded-3xl shadow-xl hidden lg:flex flex-col justify-between"
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
          >
            <div className="flex justify-between items-center">
              <p className="text-xs font-bold text-zinc-400">Total Savings</p>
              <div className="w-2 h-2 rounded-full bg-lime-500" />
            </div>
            <p className="text-2xl font-bold">$12,490</p>
            <div className="flex gap-1 items-end h-12">
              {[4, 7, 5, 8, 6, 9].map((h, i) => (
                <div
                  key={i}
                  className="flex-1 bg-lime-500 rounded-sm"
                  style={{ height: `${h * 10}%` }}
                />
              ))}
            </div>
          </motion.div>

          <motion.div
            className="absolute -bottom-10 -left-10 w-48 bg-white p-6 rounded-3xl shadow-xl hidden lg:block"
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 6, delay: 1 }}
          >
            <p className="text-xs font-bold text-zinc-400 mb-4">
              Top Categories
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
                <p className="text-xs font-medium">Food</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-lime-500" />
                <p className="text-xs font-medium">Rent</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-teal-500" />
                <p className="text-xs font-medium">Misc</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
