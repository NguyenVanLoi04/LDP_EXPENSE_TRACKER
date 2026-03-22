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
    <section id="faq" className="py-24 bg-zinc-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-stretch">
          {/* Left Column: Questions */}
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-6">
                Have questions? <br />
                <span className="text-emerald-600">We have answers.</span>
              </h2>
              <p className="text-zinc-600 text-lg">
                Everything you need to know about ExpenseFlow and how it can
                transform your financial life.
              </p>
            </motion.div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <button
                    onClick={() =>
                      setActiveIndex(activeIndex === index ? null : index)
                    }
                    className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 ${
                      activeIndex === index
                        ? "bg-white border-emerald-200 shadow-xl shadow-emerald-50/50"
                        : "bg-white/50 border-zinc-100 hover:border-zinc-200 hover:bg-white"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-4">
                      <span
                        className={`font-bold text-lg ${
                          activeIndex === index
                            ? "text-emerald-700"
                            : "text-zinc-900"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <div
                        className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          activeIndex === index
                            ? "bg-emerald-600 text-white rotate-0"
                            : "bg-zinc-100 text-zinc-500 group-hover:bg-zinc-200"
                        }`}
                      >
                        {activeIndex === index ? (
                          <Minus size={18} />
                        ) : (
                          <Plus
                            size={18}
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
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 text-zinc-600 leading-relaxed border-t border-zinc-100 mt-4">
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
            className="flex-1 relative min-h-[500px] lg:min-h-full rounded-[2.5rem] overflow-hidden shadow-2xl"
          >
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-linear-to-br from-emerald-600 via-emerald-500 to-lime-500" />

            {/* Decorative Patterns/Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-lime-400/20 blur-3xl rounded-full translate-y-1/2 -translate-x-1/2" />

            {/* Illustration */}
            <div className="absolute inset-0 flex items-center justify-center p-12">
              <motion.div
                animate={{
                  y: [0, -20, 0],
                  rotate: [0, 2, 0, -2, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative w-full aspect-square max-w-sm"
              >
                <div className="absolute inset-0 bg-white/10 blur-2xl rounded-full scale-110" />
                <Image
                  src="/images/faq.png"
                  alt="FAQ Illustration"
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
                  priority
                />
              </motion.div>
            </div>

            {/* Floating Glass Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="absolute bottom-10 left-10 right-10 p-8 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl"
            >
              <div className="flex items-center gap-4 mb-2">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-emerald-600 shadow-lg">
                  <Plus className="rotate-45" />
                </div>
                <div>
                  <h4 className="text-white font-bold">
                    Still have questions?
                  </h4>
                  <p className="text-emerald-50/80 text-sm">
                    Our team is here to help you 24/7
                  </p>
                </div>
              </div>
              <button className="w-full mt-4 py-3 bg-white text-emerald-600 font-bold rounded-xl hover:bg-emerald-50 transition-colors shadow-lg">
                Contact Support
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
