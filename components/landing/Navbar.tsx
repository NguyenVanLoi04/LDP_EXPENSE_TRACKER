"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { motion, useScroll } from "framer-motion";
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
      className={`fixed top-4 left-0 right-0 z-50 flex justify-center px-4`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div 
        className={`flex items-center justify-between w-full max-w-6xl px-6 transition-all duration-500 rounded-full ${
          isScrolled ? "glass shadow-2xl py-3" : "py-5"
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 group">
            {/* Glowing background shapes */}
            <div className="absolute top-0 right-0 w-6 h-6 bg-linear-to-br from-primary to-lime-500 rounded-full blur-[4px] opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 w-6 h-6 bg-linear-to-tr from-teal-400 to-primary rounded-lg blur-[4px] rotate-12 opacity-60 group-hover:opacity-100 transition-opacity duration-500"></div>
            {/* Glassmorphic container */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-md rounded-xl border border-white/10 flex items-center justify-center transition-transform duration-500 group-hover:scale-110">
              {/* Custom Layers SVG */}
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Expense<span className="text-primary">Flow</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-1 text-sm font-medium">
          {["Features", "How It Works", "Pricing", "FAQ"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="px-4 py-2 text-muted-foreground hover:text-foreground hover:bg-white/5 rounded-full transition-all duration-300"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" className="hidden sm:inline-flex rounded-full text-muted-foreground hover:text-foreground hover:bg-white/5">
              Log in
            </Button>
          </Link>

          <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(var(--color-primary),0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(var(--color-primary),0.5)]">
            Download App
          </Button>
        </div>
      </div>
    </motion.header>
  );
};
