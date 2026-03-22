"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, useScroll } from "framer-motion";
import { Wallet } from "lucide-react";
import Link from "next/link";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useEffect(() => {
    return scrollY.onChange((latest) => {
      setIsScrolled(latest > 50);
    });
  }, [scrollY]);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-linear-to-br from-emerald-600 to-lime-500 p-2 rounded-lg text-white">
            <Wallet size={24} />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-600">
            ExpenseFlow
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {["Features", "How It Works", "Pricing", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="text-sm font-medium text-gray-600 hover:text-emerald-600 transition-colors"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex">
              Log in
            </Button>
          </Link>

          <Button className="bg-linear-to-r from-emerald-600 to-lime-500 hover:from-emerald-700 hover:to-lime-600 shadow-md">
            Download App
          </Button>
        </div>
      </div>
    </motion.header>
  );
};
