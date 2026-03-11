"use client";

import { Wallet, Twitter, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-white border-t border-zinc-100 py-16">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-16">
          <div className="max-w-sm">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-linear-to-br from-emerald-600 to-lime-500 p-2 rounded-lg text-white">
                <Wallet size={20} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-600">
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
