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
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
          ? "bg-white/80 backdrop-blur-md shadow-sm py-3"
          : "bg-transparent py-5"
        }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10">
            {/* Glowing background shapes */}
            <div className="absolute top-0 right-0 w-6 h-6 bg-linear-to-br from-emerald-400 to-teal-500 rounded-full mix-blend-multiply blur-[2px] opacity-80 animate-pulse"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 bg-linear-to-tr from-lime-400 to-emerald-300 rounded-lg mix-blend-multiply blur-[2px] rotate-12 opacity-80"></div>
            {/* Glassmorphic container */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-md rounded-xl border border-white/60 shadow-sm flex items-center justify-center">
              {/* Custom Layers SVG representing financial stacks */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-emerald-800">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-700 to-lime-600">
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
