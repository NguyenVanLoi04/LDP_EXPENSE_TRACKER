"use client";

import { Wallet, Twitter, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-zinc-100 py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-3 mb-6">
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
            <p className="text-zinc-500 leading-relaxed mb-8">
              Beautifully simple personal finance tracking. Built for clarity
              and control. Join over 50,000 active users.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-2 bg-zinc-100 rounded-full text-zinc-600 hover:bg-emerald-600 hover:text-white transition-all"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-zinc-100 rounded-full text-zinc-600 hover:bg-zinc-900 hover:text-white transition-all"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-zinc-100 rounded-full text-zinc-600 hover:bg-emerald-700 hover:text-white transition-all"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold mb-6 text-zinc-900">Product</h4>
              <ul className="space-y-4">
                {["Features", "Integrations", "Pricing", "Dashboard"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-zinc-500 hover:text-emerald-600 transition-colors"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-zinc-900">Company</h4>
              <ul className="space-y-4">
                {["About Us", "Contact", "Careers", "Legal"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-zinc-500 hover:text-emerald-600 transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center bg-zinc-50 p-8 rounded-3xl gap-4">
          <p className="text-zinc-500 text-sm">
            © 2024 ExpenseFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-zinc-500 hover:text-zinc-900 transition-colors"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
