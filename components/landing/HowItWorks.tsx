"use client";

import { motion } from "framer-motion";
import { ListPlus, LineChart, TrendingUp } from "lucide-react";

const steps = [
  {
    title: "Add your expenses",
    description:
      "Scan receipts, connect your bank, or add transactions manually in seconds.",
    icon: <ListPlus className="w-10 h-10" />,
    color: "bg-emerald-600 text-white",
  },
  {
    title: "Analyze spending",
    description:
      "See exactly where your money goes with intuitive categorization and graphs.",
    icon: <LineChart className="w-10 h-10" />,
    color: "bg-lime-500 text-white",
  },
  {
    title: "Improve your financial habits",
    description:
      "Set goals and get personalized advice to save more for the things that matter.",
    icon: <TrendingUp className="w-10 h-10" />,
    color: "bg-teal-600 text-white",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-24 bg-zinc-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold mb-6"
          >
            How it works
          </motion.h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-200 hidden md:block" />

          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center mb-20 last:mb-0 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Content */}
              <motion.div
                className="flex-1 text-center md:text-left mb-8 md:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
              >
                <div
                  className={`p-8 bg-white rounded-3xl shadow-sm border border-zinc-100 max-w-lg mx-auto ${index % 2 !== 0 ? "md:mr-0 md:ml-auto md:text-right" : "md:ml-0 md:mr-auto"}`}
                >
                  <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                  <p className="text-zinc-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>

              {/* Icon / Center */}
              <div className="relative z-10 mx-auto md:mx-12">
                <motion.div
                  className={`w-20 h-20 rounded-2xl ${step.color} shadow-lg flex items-center justify-center`}
                  initial={{ rotate: -45, scale: 0.5 }}
                  whileInView={{ rotate: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                >
                  {step.icon}
                </motion.div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-emerald-100 rounded-full -z-10 blur-xl opacity-30" />
              </div>

              {/* Empty Space for alignment */}
              <div className="flex-1 hidden md:block" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
