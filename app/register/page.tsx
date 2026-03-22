"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Wallet, ArrowLeft, Mail, Lock, User, TrendingUp } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      {/* Background Orbs */}
      {/* <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-120 h-120 bg-emerald-200/40 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-120 h-120 bg-lime-200/40 rounded-full blur-3xl opacity-60" /> */}

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full grid lg:grid-cols-2 rounded-4xl bg-white shadow-2xl overflow-hidden border border-white/50 relative z-10"
      >
        {/* Left Side: Registration Form */}
        <div className="p-8 lg:p-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-400 hover:text-emerald-600 transition-all mb-8 group"
          >
            <ArrowLeft
              size={18}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="mb-8">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-linear-to-br from-emerald-600 to-lime-500 p-2.5 rounded-xl text-white shadow-lg shadow-emerald-200">
                <Wallet size={24} />
              </div>
              <span className="text-2xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-600">
                ExpenseFlow
              </span>
            </div>
            <h1 className="text-3xl font-extrabold text-zinc-900 mb-2 mt-2">
              Start for Free
            </h1>
            <p className="text-zinc-500 font-medium">
              Take control of your finances in just minutes.
            </p>
          </div>

          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <div className="space-y-1.5">
              <label className="text-sm font-bold text-zinc-700 ml-1">
                Full Name
              </label>
              <div className="relative group">
                <User
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-emerald-500 transition-colors"
                  size={18}
                />
                <Input
                  type="text"
                  placeholder="John Doe"
                  className="pl-11 h-12 bg-zinc-50 border-zinc-200 rounded-xl focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-zinc-700 ml-1">
                Email Address
              </label>
              <div className="relative group">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-emerald-500 transition-colors"
                  size={18}
                />
                <Input
                  type="email"
                  placeholder="name@example.com"
                  className="pl-11 h-12 bg-zinc-50 border-zinc-200 rounded-xl focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-bold text-zinc-700 ml-1">
                Password
              </label>
              <div className="relative group">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400 group-focus-within:text-emerald-500 transition-colors"
                  size={18}
                />
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-11 h-12 bg-zinc-50 border-zinc-200 rounded-xl focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <div className="relative flex items-center h-5">
                <input
                  id="terms"
                  type="checkbox"
                  className="w-5 h-5 rounded-md border-zinc-300 text-emerald-600 focus:ring-emerald-500 accent-emerald-600 cursor-pointer"
                  required
                />
              </div>
              <label
                htmlFor="terms"
                className="text-xs text-zinc-500 font-medium leading-relaxed"
              >
                I agree to the{" "}
                <button className="text-emerald-600 font-bold hover:underline">
                  Terms of Service
                </button>{" "}
                and{" "}
                <button className="text-emerald-600 font-bold hover:underline">
                  Privacy Policy
                </button>{" "}
                of ExpenseFlow.
              </label>
            </div>

            <Button className="w-full h-13 text-md font-bold bg-linear-to-r from-emerald-600 to-lime-500 hover:shadow-xl hover:shadow-emerald-200 transition-all duration-300 rounded-xl mt-2 active:scale-95 text-white">
              Register Now
            </Button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-100"></div>
              </div>
              <div className="relative flex justify-center text-[10px] font-black uppercase tracking-widest">
                <span className="bg-white px-3 text-zinc-400">
                  Or sign up with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-12 border-zinc-200 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all font-bold"
              >
                <Image
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  width={18}
                  height={18}
                  className="mr-2.5"
                />
                Google
              </Button>
              <Button
                variant="outline"
                className="h-12 border-zinc-200 rounded-xl hover:bg-zinc-50 hover:border-zinc-300 transition-all font-bold"
              >
                Apple
              </Button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-zinc-500 font-medium">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-extrabold text-emerald-600 hover:text-emerald-700 transition-colors"
            >
              Log in now
            </Link>
          </p>
        </div>

        {/* Right Side: Visual Showcase */}
        <div className="hidden lg:flex flex-col justify-center items-center bg-linear-to-br from-emerald-600 to-lime-500 p-12 relative overflow-hidden text-white">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -right-20 w-100 h-100 border-2 border-white/5 rounded-full"
          />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative z-10 w-full"
          >
            <div className="bg-white/10 backdrop-blur-2xl border border-white/20 rounded-[2.5rem] p-8 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)]">
              <div className="flex items-center justify-between mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md">
                    <TrendingUp size={28} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Savings Goal</h3>
                    <p className="text-emerald-50/70 text-sm italic">
                      Updated 2 mins ago
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black">85%</span>
                </div>
              </div>

              <div className="h-32 flex items-end gap-3 px-2 mb-8">
                {[40, 60, 45, 75, 55, 90, 85].map((height, i) => (
                  <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    transition={{
                      delay: 1 + i * 0.1,
                      duration: 0.8,
                      ease: "easeOut",
                    }}
                    className={`flex-1 rounded-t-lg bg-white/${i === 5 ? "100" : "20"} relative group`}
                  >
                    {i === 5 && (
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-emerald-600 text-[10px] font-black px-2 py-1 rounded-md shadow-lg">
                        MAX
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-center">
                  <p className="text-xs text-emerald-50/60 font-bold mb-1 uppercase tracking-tighter">
                    Income
                  </p>
                  <p className="text-lg font-bold">+$2,450</p>
                </div>
                <div className="bg-white/5 rounded-2xl p-4 border border-white/10 text-center">
                  <p className="text-xs text-emerald-50/60 font-bold mb-1 uppercase tracking-tighter">
                    Expenses
                  </p>
                  <p className="text-lg font-bold">-$1,120</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div className="text-center mt-12 relative z-10">
            <h2 className="text-4xl font-black mb-4 tracking-tight leading-tight">
              Building a sustainable <br /> financial future
            </h2>
            <p className="text-emerald-50/80 text-lg max-w-sm mx-auto font-medium leading-relaxed">
              Join 50,000+ users optimizing their cash flow every day.
            </p>
          </div>

          <div className="mt-8 flex gap-3 opacity-60">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-2.5 h-2.5 rounded-full bg-white" />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
