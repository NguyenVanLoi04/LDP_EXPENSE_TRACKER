"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import Image from "next/image";

const faqs = [
  {
    question: "What is ExpenseFlow?",
    answer:
      "ExpenseFlow is a modern personal finance tracker designed to help you organize your income and expenses with clarity and ease. It provides deep insights into your spending habits.",
  },
  {
    question: "Is my financial data secure?",
    answer:
      "Absolutely. We use bank-level 256-bit encryption to protect your data. Your privacy is our top priority, and we never sell your information to third parties.",
  },
  {
    question: "How do I sync with my bank?",
    answer:
      "ExpenseFlow supports over 10,000 financial institutions worldwide. Simply connect your account securely through our encrypted API to sync transactions automatically.",
  },
  {
    question: "Can I use it for business expenses?",
    answer:
      "Yes! You can create separate tags or categories for business expenses, making it easy to generate reports for tax season or reimbursements.",
  },
  {
    question: "Is there a mobile app available?",
    answer:
      "Yes, ExpenseFlow is available on both iOS and Android. You can download it from the App Store or Google Play Store to track your finances on the go.",
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-32 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-stretch">
          {/* Left Column: Questions */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight">
                Have questions? <br />
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400">We have answers.</span>
              </h2>
              <p className="text-muted-foreground text-xl font-light">
                Everything you need to know about ExpenseFlow and how it can
                transform your financial life.
              </p>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="group"
                >
                  <button
                    onClick={() =>
                      setActiveIndex(activeIndex === index ? null : index)
                    }
                    className={`w-full text-left p-6 rounded-[2rem] glass-card transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-primary/10 border-primary/30 shadow-[0_0_30px_rgba(var(--color-primary),0.1)]"
                        : "bg-black/20 border-white/5 hover:border-white/20 hover:bg-white/5"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-4">
                      <span
                        className={`font-bold text-lg transition-colors ${
                          activeIndex === index
                            ? "text-foreground"
                            : "text-muted-foreground group-hover:text-foreground"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <div
                        className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                          activeIndex === index
                            ? "bg-primary text-primary-foreground shadow-[0_0_15px_rgba(var(--color-primary),0.5)] rotate-0"
                            : "bg-white/5 text-muted-foreground group-hover:bg-white/10 group-hover:text-foreground"
                        }`}
                      >
                        {activeIndex === index ? (
                          <Minus size={20} />
                        ) : (
                          <Plus
                            size={20}
                            className="rotate-0 group-hover:rotate-90 transition-transform"
                          />
                        )}
                      </div>
                    </div>

                    <AnimatePresence>
                      {activeIndex === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 text-muted-foreground leading-relaxed border-t border-white/10 mt-4 font-light">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Side Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 relative min-h-[500px] lg:min-h-full rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10"
          >
            {/* Dark Premium Background */}
            <div className="absolute inset-0 bg-zinc-900" />
            
            {/* Animated Glow Elements */}
            <motion.div 
              className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/20 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div 
              className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-teal-500/20 blur-[100px] rounded-full translate-y-1/2 -translate-x-1/2"
              animate={{ opacity: [0.3, 0.6, 0.3], scale: [1, 1.2, 1] }}
              transition={{ duration: 8, delay: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* Illustration Area */}
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <motion.div
                animate={{
                  y: [-10, 10, -10],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full aspect-square max-w-sm"
              >
                <div className="absolute inset-0 bg-primary/10 blur-3xl rounded-full scale-110" />
                <Image
                  src="/images/faq.png"
                  alt="FAQ Illustration"
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] opacity-90 mix-blend-screen"
                  priority
                />
              </motion.div>
            </div>

            {/* Floating Glass Support Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 left-10 right-10 p-6 glass-card bg-black/40 border border-white/20 rounded-[2rem] backdrop-blur-xl"
            >
              <div className="flex items-center gap-5 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary shadow-[0_0_15px_rgba(var(--color-primary),0.3)] border border-primary/30">
                  <Plus className="rotate-45 w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-foreground font-bold text-lg tracking-tight">
                    Still have questions?
                  </h4>
                  <p className="text-muted-foreground text-sm font-light">
                    Our team is here to help you 24/7
                  </p>
                </div>
              </div>
              <button className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl hover:bg-primary/90 transition-all shadow-[0_0_15px_rgba(var(--color-primary),0.3)] hover:shadow-[0_0_25px_rgba(var(--color-primary),0.5)]">
                Contact Support
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
