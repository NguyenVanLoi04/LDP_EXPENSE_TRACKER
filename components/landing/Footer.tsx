"use client";

import { Twitter, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-background border-t border-white/5 py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-primary/5 via-background to-background pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between gap-12 mb-20">
          <div className="max-w-sm">
            <div className="flex items-center gap-4 mb-8">
              <div className="relative flex items-center justify-center w-12 h-12">
                <div className="absolute inset-0 bg-primary/20 rounded-xl blur-md"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary to-teal-400 opacity-20 rounded-xl blur-lg animate-pulse"></div>
                <div className="absolute inset-0 glass-card rounded-xl border-white/10 flex items-center justify-center bg-black/40">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-primary">
                    <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
              <span className="text-2xl font-bold text-transparent bg-clip-text bg-linear-to-r from-primary to-teal-400 tracking-tight">
                ExpenseFlow
              </span>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-10 font-light">
              Beautifully simple personal finance tracking. Built for clarity
              and control. Join over 50,000 active users achieving financial freedom.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="p-3 bg-white/5 rounded-full text-muted-foreground hover:bg-primary/20 hover:text-primary transition-all border border-transparent hover:border-primary/30"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-full text-muted-foreground hover:bg-white/10 hover:text-foreground transition-all border border-transparent hover:border-white/20"
              >
                <Github size={20} />
              </a>
              <a
                href="#"
                className="p-3 bg-white/5 rounded-full text-muted-foreground hover:bg-teal-500/20 hover:text-teal-400 transition-all border border-transparent hover:border-teal-500/30"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24">
            <div>
              <h4 className="font-bold mb-8 text-foreground uppercase tracking-widest text-sm">Product</h4>
              <ul className="space-y-5">
                {["Features", "Integrations", "Pricing", "Dashboard"].map(
                  (item) => (
                    <li key={item}>
                      <a
                        href="#"
                        className="text-muted-foreground hover:text-primary transition-colors font-light"
                      >
                        {item}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-8 text-foreground uppercase tracking-widest text-sm">Company</h4>
              <ul className="space-y-5">
                {["About Us", "Contact", "Careers", "Legal"].map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="text-muted-foreground hover:text-primary transition-colors font-light"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center glass-card p-8 rounded-[2rem] gap-6 border-white/5 bg-black/20">
          <p className="text-muted-foreground text-sm font-light">
            © 2024 ExpenseFlow. All rights reserved.
          </p>
          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-light"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors text-sm font-light"
            >
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
