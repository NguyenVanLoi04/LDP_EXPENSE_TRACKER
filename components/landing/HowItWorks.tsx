"use client";

import { motion } from "framer-motion";
import { PenTool, Waves, Sprout } from "lucide-react";

const steps = [
  {
    title: "Capture Every Detail",
    description:
      "Scan receipts, connect your bank, or add transactions manually in seconds. Your data, effortlessly synced.",
    icon: <PenTool className="w-8 h-8" />,
    color: "from-primary to-teal-400",
  },
  {
    title: "Deep Analytics",
    description:
      "See exactly where your money goes with intuitive categorization, predictive models, and stunning graphs.",
    icon: <Waves className="w-8 h-8" />,
    color: "from-teal-400 to-cyan-400",
  },
  {
    title: "Flourishing Wealth",
    description:
      "Set intelligent goals and get personalized, AI-driven advice to accelerate your savings and investments.",
    icon: <Sprout className="w-8 h-8" />,
    color: "from-lime-400 to-primary",
  },
];

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="py-32 bg-background relative overflow-hidden">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.h2
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-bold mb-6 text-foreground tracking-tight"
          >
            How it works
          </motion.h2>
          <motion.div 
            className="w-24 h-1 bg-linear-to-r from-primary to-teal-400 mx-auto rounded-full"
            initial={{ width: 0 }}
            whileInView={{ width: 96 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
          />
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical Glowing Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-white/5 hidden md:block">
            <motion.div 
              className="w-full h-1/3 bg-linear-to-b from-transparent via-primary to-transparent blur-[2px]"
              animate={{ y: [0, 800, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            />
          </div>

          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col md:flex-row items-center mb-24 last:mb-0 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}
            >
              {/* Content */}
              <motion.div
                className="flex-1 text-center md:text-left mb-10 md:mb-0"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50, y: 20 }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <div
                  className={`p-8 glass-card rounded-3xl border-white/5 max-w-lg mx-auto hover:border-white/20 transition-all duration-500 bg-black/20 ${index % 2 !== 0 ? "md:mr-0 md:ml-auto md:text-right" : "md:ml-0 md:mr-auto"}`}
                >
                  <h3 className="text-3xl font-bold mb-4 text-foreground">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg font-light">
                    {step.description}
                  </p>
                </div>
              </motion.div>

              {/* Icon / Center */}
              <div className="relative z-10 mx-auto md:mx-16 my-8 md:my-0">
                <motion.div
                  className={`w-24 h-24 bg-linear-to-br ${step.color} shadow-lg flex items-center justify-center text-black relative`}
                  initial={{ opacity: 0, scale: 0.5, rotate: -45 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  animate={{
                    borderRadius: [
                      "40% 60% 70% 30% / 40% 50% 60% 50%",
                      "60% 40% 30% 70% / 50% 60% 40% 50%",
                      "40% 60% 70% 30% / 40% 50% 60% 50%",
                    ],
                  }}
                  viewport={{ once: true }}
                  transition={{ 
                    duration: 8 + index, 
                    repeat: Infinity, 
                    ease: "easeInOut",
                    scale: { duration: 0.5, ease: "backOut" },
                    rotate: { duration: 0.5, ease: "backOut" }
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 rounded-full blur-md" />
                  <div className="relative z-10">{step.icon}</div>
                </motion.div>
                <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-linear-to-br ${step.color} rounded-full -z-10 blur-3xl opacity-20 animate-pulse`} />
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
