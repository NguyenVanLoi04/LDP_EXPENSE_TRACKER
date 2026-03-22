"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

const plans = [
  {
    name: "Cơ bản (Free)",
    price: { monthly: "0đ", yearly: "0đ" },
    description: "Dành cho cá nhân mới bắt đầu quản lý tài chính.",
    features: [
      "Theo dõi thu chi cơ bản",
      "Báo cáo hàng tuần",
      "Hỗ trợ 1 loại tiền tệ",
      "Lưu trữ đám mây cơ bản",
    ],
    cta: "Bắt đầu miễn phí",
    popular: false,
  },
  {
    name: "Nâng cao (Pro)",
    price: { monthly: "99.000đ", yearly: "890.000đ" },
    description: "Dành cho người dùng muốn kiểm soát tài chính chuyên sâu.",
    features: [
      "Mọi tính năng của gói Cơ bản",
      "Báo cáo phân tích chuyên sâu AI",
      "Đa tiền tệ",
      "Đồng bộ hóa ngân hàng",
      "Xuất dữ liệu Excel/PDF",
    ],
    cta: "Dùng thử ngay",
    popular: true,
  },
  {
    name: "Gia đình",
    price: { monthly: "199.000đ", yearly: "1.790.000đ" },
    description: "Giải pháp tài chính cho cả gia đình.",
    features: [
      "Mọi tính năng của gói Nâng cao",
      "Tối đa 4 thành viên",
      "Quản lý ngân sách chung",
      "Hỗ trợ ưu tiên 24/7",
    ],
    cta: "Liên hệ ngay",
    popular: false,
  },
];

export const Pricing = () => {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-20 w-96 h-96 bg-emerald-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/2 -right-20 w-80 h-80 bg-lime-50 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-emerald-600 uppercase bg-emerald-50 rounded-full">
              Bảng giá dịch vụ
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-zinc-900 mb-6 tracking-tight">
              Lựa chọn gói phù hợp hoàn hảo với bạn
            </h2>
            <p className="text-lg text-zinc-600 mb-10 leading-relaxed">
              Bắt đầu miễn phí và nâng cấp bất cứ khi nào bạn cần thêm sức mạnh
              để quản lý dòng tiền của mình hiệu quả hơn.
            </p>
          </motion.div>

          {/* Billing Toggle */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center gap-6 mb-12"
          >
            <span
              className={`text-sm font-semibold transition-colors ${
                billingCycle === "monthly" ? "text-zinc-900" : "text-zinc-400"
              }`}
            >
              Hàng tháng
            </span>
            <button
              onClick={() =>
                setBillingCycle((prev) =>
                  prev === "monthly" ? "yearly" : "monthly",
                )
              }
              className="relative w-16 h-8 bg-zinc-100 rounded-full p-1.5 transition-all duration-300 hover:bg-zinc-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 group"
            >
              <div
                className={`w-5 h-5 bg-emerald-600 rounded-full shadow-lg transform transition-transform duration-300 ${
                  billingCycle === "yearly" ? "translate-x-8" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-semibold transition-colors flex items-center gap-2 ${
                billingCycle === "yearly" ? "text-zinc-900" : "text-zinc-400"
              }`}
            >
              Hàng năm
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-emerald-100 text-emerald-700 rounded-md uppercase tracking-wider">
                Giảm 20%
              </span>
            </span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative flex flex-col p-8 rounded-[2rem] border ${
                plan.popular
                  ? "border-emerald-500 shadow-2xl shadow-emerald-100/50 bg-white"
                  : "border-zinc-100 shadow-xl shadow-zinc-200/40 bg-white/80 backdrop-blur-sm"
              } transition-all duration-300 hover:-translate-y-2`}
            >
              {plan.popular && (
                <div className="absolute top-0 right-10 -translate-y-1/2 bg-emerald-600 text-white px-5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.15em] shadow-lg shadow-emerald-200">
                  Phổ biến nhất
                </div>
              )}

              <div className="mb-8">
                <h3 className="text-2xl font-bold text-zinc-900 mb-3 tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                  {plan.description}
                </p>
              </div>

              <div className="mb-10">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-5xl font-extrabold text-zinc-900 tracking-tighter">
                    {billingCycle === "monthly"
                      ? plan.price.monthly
                      : plan.price.yearly}
                  </span>
                  <span className="text-zinc-400 font-bold text-sm uppercase tracking-widest">
                    /{billingCycle === "monthly" ? "tháng" : "năm"}
                  </span>
                </div>
              </div>

              <div className="mb-10 grow">
                <ul className="space-y-4">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3.5 group"
                    >
                      <div
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${plan.popular ? "bg-emerald-100" : "bg-zinc-100"}`}
                      >
                        <Check
                          className={`w-3 h-3 ${plan.popular ? "text-emerald-600" : "text-zinc-500"}`}
                        />
                      </div>
                      <span className="text-[15px] text-zinc-600 font-medium leading-tight group-hover:text-zinc-900 transition-colors">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                size="lg"
                variant={plan.popular ? "default" : "outline"}
                className={`w-full rounded-2xl h-14 text-base font-bold shadow-sm transition-all ${
                  plan.popular
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white hover:shadow-emerald-200/50 hover:shadow-xl"
                    : "border-2 border-zinc-100 hover:border-emerald-600 hover:text-emerald-600 bg-white"
                }`}
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
