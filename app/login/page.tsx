"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { Wallet, ArrowLeft, Mail, Lock, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-zinc-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-120 h-120 bg-emerald-200/40 rounded-full blur-3xl opacity-60" />
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-120 h-120 bg-lime-200/40 rounded-full blur-3xl opacity-60" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-5xl w-full grid lg:grid-cols-2 rounded-4xl bg-white shadow-2xl overflow-hidden border border-white/50 relative z-10"
      >
        {/* Left Side: Form */}
        <div className="p-8 lg:p-12">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-zinc-500 hover:text-emerald-600 transition-colors mb-12"
          >
            <ArrowLeft size={18} />
            <span className="text-sm font-medium">Back to Home</span>
          </Link>

          <div className="mb-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-linear-to-br from-emerald-600 to-lime-500 p-2 rounded-lg text-white">
                <Wallet size={24} />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-linear-to-r from-emerald-600 to-lime-600">
                ExpenseFlow
              </span>
            </div>
            <h1 className="text-3xl font-bold text-zinc-900 mb-2">
              Welcome Back
            </h1>
            <p className="text-zinc-500">
              Please enter your details to sign in to your account.
            </p>
          </div>

          <form
            className="space-y-5"
            onSubmit={(e) => {
              e.preventDefault();
              router.push("/dashboard");
            }}
          >
            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 ml-1">
                Email Address
              </label>
              <div className="relative">
                <Mail
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  size={18}
                />
                <Input
                  type="email"
                  placeholder="name@example.com"
                  className="pl-10 h-12 bg-zinc-50 border-zinc-200 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-semibold text-zinc-700 ml-1">
                Password
              </label>
              <div className="relative">
                <Lock
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                  size={18}
                />
                <Input
                  type="password"
                  placeholder="••••••••"
                  className="pl-10 h-12 bg-zinc-50 border-zinc-200 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                />
              </div>
            </div>

            <div className="flex items-center justify-between py-1">
              <label className="flex items-center gap-2 cursor-pointer group">
                <div className="w-4 h-4 rounded border border-zinc-300 flex items-center justify-center group-hover:border-emerald-500 transition-colors">
                  <div className="w-2 h-2 rounded-sm bg-emerald-500 opacity-0 group-has-checked:opacity-100 transition-opacity" />

                  <input type="checkbox" className="sr-only" />
                </div>
                <span className="text-sm text-zinc-600">Remember me</span>
              </label>
              <button
                type="button"
                className="text-sm font-semibold text-emerald-600 hover:text-emerald-700 transition-colors"
              >
                Forgot password?
              </button>
            </div>

            <Button className="w-full h-12 text-md font-bold bg-linear-to-r from-emerald-600 to-lime-500 hover:opacity-90 shadow-lg shadow-emerald-100 mt-4 transition-all hover:scale-[1.02]">
              Sign In
            </Button>

            <div className="relative py-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-zinc-100"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-zinc-400 italic">
                  or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Button
                variant="outline"
                className="h-11 border-zinc-200 hover:bg-zinc-50 transition-colors font-medium"
              >
                <Image
                  src="https://www.google.com/favicon.ico"
                  alt="Google"
                  width={16}
                  height={16}
                  className="mr-2"
                />
                Google
              </Button>
              <Button
                variant="outline"
                className="h-11 border-zinc-200 hover:bg-zinc-50 transition-colors font-medium"
              >
                Apple
              </Button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm text-zinc-500">
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-bold text-emerald-600 hover:underline"
            >
              Sign up for free
            </Link>
          </p>
        </div>

        {/* Right Side: Showcase */}
        <div className="hidden lg:flex flex-col justify-center items-center bg-linear-to-br from-emerald-600 to-lime-500 p-12 relative overflow-hidden text-white">
          <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-80 h-80 bg-white/10 rounded-full blur-3xl" />

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="relative z-10 w-full mb-10"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-emerald-600">
                  <CheckCircle2 size={32} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Secure & Private</h3>
                  <p className="text-emerald-50/80 text-sm">
                    Your data is encrypted and safe.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "75%" }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-white shadow-[0_0_15px_rgba(255,255,255,0.5)]"
                  />
                </div>
                <div className="flex justify-between text-xs font-medium text-emerald-50/70">
                  <span>Security Status</span>
                  <span>75% Optimal</span>
                </div>
              </div>

              <div className="mt-8 grid grid-cols-2 gap-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-20 bg-white/5 rounded-xl border border-white/10 flex items-center justify-center"
                  >
                    <div
                      className={`w-8 h-8 rounded-full ${i % 2 === 0 ? "bg-lime-400" : "bg-emerald-400"} opacity-20`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="text-center relative z-10">
            <h2 className="text-4xl font-extrabold mb-4 tracking-tight">
              Smart Financial <br /> Management
            </h2>
            <p className="text-emerald-50 opacity-90 text-lg max-w-sm mx-auto font-light leading-relaxed">
              &quot;Experience the simplest way to track your expenses and save
              more every month.&quot;
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
