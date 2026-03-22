"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  ArrowRightLeft,
  PieChart,
  Settings,
  LogOut,
  Bell,
  Search,
  ArrowUpRight,
  ArrowDownRight,
  Plus,
  Wallet,
  TrendingUp,
  CreditCard,
  DollarSign,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");

  const transactions = [
    {
      id: 1,
      title: "Groceries",
      category: "Food",
      amount: -120.5,
      date: "Today, 10:24 AM",
      icon: <CreditCard size={18} />,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: 2,
      title: "Monthly Salary",
      category: "Income",
      amount: 4500.0,
      date: "Yesterday, 09:00 AM",
      icon: <DollarSign size={18} />,
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 3,
      title: "Netflix Subscription",
      category: "Entertainment",
      amount: -15.99,
      date: "Oct 24, 14:30 PM",
      icon: <CreditCard size={18} />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 4,
      title: "Uber Ride",
      category: "Transport",
      amount: -24.0,
      date: "Oct 22, 18:45 PM",
      icon: <ArrowRightLeft size={18} />,
      color: "bg-blue-100 text-blue-600",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-50 flex overflow-hidden">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -250 }}
        animate={{ x: 0 }}
        className="w-64 bg-white border-r border-zinc-200 hidden md:flex flex-col z-20"
      >
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-linear-to-br from-emerald-600 to-lime-500 p-2 rounded-lg text-white shadow-md shadow-emerald-200">
              <Wallet size={20} />
            </div>
            <span className="text-xl font-bold text-zinc-900 tracking-tight">
              ExpenseFlow
            </span>
          </Link>
        </div>

        <div className="flex-1 px-4 py-6 space-y-1">
          <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 px-3">
            Menu
          </div>

          <button
            onClick={() => setActiveTab("overview")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "overview"
                ? "bg-emerald-50 text-emerald-700 shadow-sm"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab("transactions")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "transactions"
                ? "bg-emerald-50 text-emerald-700 shadow-sm"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            }`}
          >
            <ArrowRightLeft size={20} />
            Transactions
          </button>

          <button
            onClick={() => setActiveTab("analytics")}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium transition-all ${
              activeTab === "analytics"
                ? "bg-emerald-50 text-emerald-700 shadow-sm"
                : "text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900"
            }`}
          >
            <PieChart size={20} />
            Analytics
          </button>

          <div className="pt-8 text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-4 px-3">
            Settings
          </div>

          <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 transition-all">
            <Settings size={20} />
            Preferences
          </button>
        </div>

        <div className="p-4 border-t border-zinc-200">
          <Link
            href="/login"
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            Logout
          </Link>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Topbar */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-zinc-200 flex items-center justify-between px-6 lg:px-10 z-10 sticky top-0">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden sm:block">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"
                size={18}
              />
              <Input
                type="text"
                placeholder="Search transactions, categories..."
                className="pl-10 bg-zinc-50 border-zinc-200 rounded-full h-10 w-full focus-visible:ring-emerald-500/20"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-zinc-400 hover:text-zinc-600 transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <div className="h-8 w-px bg-zinc-200 mx-2"></div>
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="text-right hidden sm:block">
                <div className="text-sm font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">
                  Alex Morgan
                </div>
                <div className="text-xs text-zinc-500">Premium Plan</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-emerald-100 to-lime-100 border-2 border-white shadow-sm flex items-center justify-center text-emerald-700 font-bold overflow-hidden">
                <Image
                  src="https://i.pravatar.cc/150?img=11"
                  alt="Profile"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 scrollbar-hide">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-6xl mx-auto space-y-8"
          >
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-zinc-900">Overview</h1>
                <p className="text-zinc-500 mt-1">
                  Here&apos;s a summary of your financial activity.
                </p>
              </div>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-6 h-11 shadow-lg shadow-emerald-200 hover:scale-105 transition-all gap-2">
                <Plus size={18} />
                Add Transaction
              </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-xl shadow-zinc-200/40 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flexitems-center gap-2 text-zinc-500 font-medium">
                      Total Balance
                    </div>
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-xl">
                      <Wallet size={20} />
                    </div>
                  </div>
                  <h2 className="text-4xl font-extrabold text-zinc-900 mb-2">
                    $12,450.00
                  </h2>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                      <TrendingUp size={14} /> +2.5%
                    </span>
                    <span className="text-zinc-400">vs last month</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-xl shadow-zinc-200/40 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-lime-50 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flexitems-center gap-2 text-zinc-500 font-medium">
                      Total Income
                    </div>
                    <div className="p-2 bg-lime-100 text-lime-600 rounded-xl">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                  <h2 className="text-4xl font-extrabold text-zinc-900 mb-2">
                    $8,500.25
                  </h2>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="flex items-center gap-1 text-emerald-600 font-semibold bg-emerald-50 px-2 py-0.5 rounded-full">
                      <TrendingUp size={14} /> +12.4%
                    </span>
                    <span className="text-zinc-400">vs last month</span>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-xl shadow-zinc-200/40 relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-50 rounded-full blur-3xl -mr-10 -mt-10 transition-transform group-hover:scale-110"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flexitems-center gap-2 text-zinc-500 font-medium">
                      Total Expense
                    </div>
                    <div className="p-2 bg-red-100 text-red-600 rounded-xl">
                      <ArrowDownRight size={20} />
                    </div>
                  </div>
                  <h2 className="text-4xl font-extrabold text-zinc-900 mb-2">
                    $3,240.50
                  </h2>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="flex items-center gap-1 text-red-600 font-semibold bg-red-50 px-2 py-0.5 rounded-full">
                      <TrendingUp size={14} className="rotate-180" /> -4.2%
                    </span>
                    <span className="text-zinc-400">vs last month</span>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Charts & Recent Transactions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Analytics Chart Placeholder */}
              <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-zinc-100 shadow-xl shadow-zinc-200/40 flex flex-col">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="text-xl font-bold text-zinc-900">Cash Flow</h3>
                  <select className="bg-zinc-50 border-none text-sm font-medium text-zinc-600 rounded-lg focus:ring-0 cursor-pointer p-2">
                    <option>Last 6 Months</option>
                    <option>This Year</option>
                  </select>
                </div>

                <div className="flex-1 flex items-end gap-2 sm:gap-4 h-64 mt-auto">
                  {/* Mock Chart Bars */}
                  {[40, 70, 45, 90, 65, 85].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 flex flex-col justify-end group cursor-pointer relative"
                    >
                      {/* Tooltip */}
                      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-zinc-800 text-white text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                        ${height * 100}
                      </div>
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${height}%` }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="bg-emerald-100 w-full rounded-t-lg relative overflow-hidden group-hover:bg-emerald-200 transition-colors"
                      >
                        <motion.div
                          className="absolute bottom-0 left-0 w-full bg-linear-to-t from-emerald-500 to-lime-400"
                          style={{ height: `${height * 0.7}%` }}
                        />
                      </motion.div>
                      <div className="text-center text-xs text-zinc-400 mt-2 font-medium">
                        {["Jan", "Feb", "Mar", "Apr", "May", "Jun"][i]}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Transactions List */}
              <div className="bg-white rounded-3xl p-6 border border-zinc-100 shadow-xl shadow-zinc-200/40 flex flex-col">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-zinc-900">Recent</h3>
                  <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">
                    View All
                  </button>
                </div>

                <div className="flex-1 space-y-4">
                  {transactions.map((tx, i) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                      className="flex items-center justify-between p-3 rounded-2xl hover:bg-zinc-50 transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.color}`}
                        >
                          {tx.icon}
                        </div>
                        <div>
                          <div className="font-bold text-zinc-900 group-hover:text-emerald-600 transition-colors">
                            {tx.title}
                          </div>
                          <div className="text-xs text-zinc-500">{tx.date}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div
                          className={`font-bold ${tx.amount > 0 ? "text-emerald-600" : "text-zinc-900"}`}
                        >
                          {tx.amount > 0 ? "+" : ""}
                          {tx.amount.toFixed(2)}
                        </div>
                        <div className="text-xs text-zinc-400">
                          {tx.category}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full mt-6 rounded-xl border-dashed border-2 border-zinc-200 text-zinc-500 hover:bg-zinc-50 hover:text-zinc-900 hover:border-zinc-300 h-12"
                >
                  See Full History
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}
