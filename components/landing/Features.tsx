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
    color: "from-primary to-teal-400",
    shadow: "shadow-primary/20",
  },
  {
    title: "Clear Analytics",
    description:
      "Get crystal clear, deep insights into your spending habits and watch your savings pool grow.",
    icon: <Sparkles className="w-8 h-8" />,
    color: "from-teal-400 to-cyan-400",
    shadow: "shadow-teal-400/20",
  },
  {
    title: "Organic Budget Growth",
    description:
      "Set smart budgets that naturally adapt to your lifestyle, helping your wealth flourish.",
    icon: <Leaf className="w-8 h-8" />,
    color: "from-lime-400 to-primary",
    shadow: "shadow-lime-400/20",
  },
];

export const Features = () => {
  return (
    <section id="features" className="py-32 bg-background relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl lg:text-6xl font-bold text-foreground mb-6 tracking-tight"
          >
            Everything you need to <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400">manage your finances</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-muted-foreground max-w-2xl mx-auto font-light"
          >
            Powerful tools that help you save more and spend smarter. Minimal
            design meets maximum functionality.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.7, ease: "easeOut" }}
              whileHover={{ y: -10 }}
              className="relative group"
            >
              <div className={`absolute inset-0 bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-10 rounded-[2rem] blur-xl transition-opacity duration-500`} />
              <Card className="h-full glass-card border-white/5 rounded-[2rem] hover:border-white/20 transition-all duration-500 overflow-hidden relative z-10 bg-black/20">
                <CardHeader className="pt-8 px-8">
                  <motion.div
                    className={`w-16 h-16 bg-linear-to-br ${feature.color} text-black shadow-lg ${feature.shadow} flex items-center justify-center mb-6 relative`}
                    animate={{
                      borderRadius: [
                        "40% 60% 70% 30% / 40% 50% 60% 50%",
                        "60% 40% 30% 70% / 50% 60% 40% 50%",
                        "40% 60% 70% 30% / 40% 50% 60% 50%",
                      ],
                    }}
                    transition={{ duration: 6 + index, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <div className="absolute inset-0 bg-white/20 rounded-full blur-md" />
                    <div className="relative z-10">{feature.icon}</div>
                  </motion.div>
                  <CardTitle className="text-2xl font-bold text-foreground">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-8 pb-8">
                  <p className="text-muted-foreground leading-relaxed">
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
