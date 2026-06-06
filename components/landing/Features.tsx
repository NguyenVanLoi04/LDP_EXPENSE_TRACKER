"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Droplet, Sparkles, Leaf } from "lucide-react";

const features = [
  {
    title: "Fluid Expense Tracking",
    description:
      "Automatically flow through your expenses. Connect accounts or add manually with absolute ease.",
    icon: <Droplet className="w-8 h-8" />,
    color: "from-emerald-400 to-teal-300",
    shadow: "shadow-emerald-200",
  },
  {
    title: "Clear Analytics",
    description:
      "Get crystal clear, deep insights into your spending habits and watch your savings pool grow.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "from-teal-400 to-cyan-300",
    shadow: "shadow-teal-200",
  },
  {
    title: "Organic Budget Growth",
    description:
      "Set smart budgets that naturally adapt to your lifestyle, helping your wealth flourish.",
    icon: <Leaf className="w-8 h-8" />,
    color: "from-lime-400 to-emerald-300",
    shadow: "shadow-lime-200",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-5xl font-bold text-zinc-900 mb-4"
          >
            Everything you need to <br />
            <span className="text-emerald-600">manage your finances</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 max-w-2xl mx-auto"
          >
            Powerful tools that help you save more and spend smarter. Minimal
            design meets maximum functionality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ y: -10 }}
            >
              <Card className="h-full border-zinc-100 hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <motion.div
                    className={`w-16 h-16 bg-linear-to-br ${feature.color} text-white shadow-lg ${feature.shadow} flex items-center justify-center mb-6`}
                    animate={{
                      borderRadius: [
                        "40% 60% 70% 30% / 40% 50% 60% 50%",
                        "60% 40% 30% 70% / 50% 60% 40% 50%",
                        "40% 60% 70% 30% / 40% 50% 60% 50%",
                      ],
                    }}
                    transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                  >
                    {feature.icon}
                  </motion.div>
                  <CardTitle className="text-xl font-bold">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-zinc-600 leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
