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
    <section id="pricing" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-20 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 -right-20 w-[600px] h-[600px] bg-teal-500/5 rounded-full blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-primary uppercase bg-primary/10 border border-primary/20 rounded-full">
              Bảng giá dịch vụ
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6 tracking-tight">
              Lựa chọn gói phù hợp hoàn hảo với bạn
            </h2>
            <p className="text-lg text-muted-foreground mb-10 leading-relaxed font-light">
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
              className={`text-sm font-medium transition-colors ${
                billingCycle === "monthly" ? "text-foreground" : "text-muted-foreground"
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
              className="relative w-16 h-8 bg-black/40 border border-white/10 rounded-full p-1.5 transition-all duration-300 hover:border-primary/50 focus:outline-none"
            >
              <div
                className={`w-5 h-5 bg-primary rounded-full shadow-[0_0_10px_rgba(var(--color-primary),0.8)] transform transition-transform duration-300 ${
                  billingCycle === "yearly" ? "translate-x-8" : "translate-x-0"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium transition-colors flex items-center gap-2 ${
                billingCycle === "yearly" ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              Hàng năm
              <span className="inline-block px-2 py-0.5 text-[10px] font-bold bg-primary/20 text-primary border border-primary/30 rounded-md uppercase tracking-wider">
                Giảm 20%
              </span>
            </span>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className={`relative flex flex-col p-8 rounded-[2rem] glass-card transition-all duration-500 hover:-translate-y-2 ${
                plan.popular ? "border-primary/50 shadow-[0_0_30px_rgba(var(--color-primary),0.15)] bg-primary/5" : "border-white/5 bg-black/20 hover:border-white/20"
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-6 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(var(--color-primary),0.5)]">
                  Phổ biến nhất
                </div>
              )}

              <div className="mb-8 pt-4">
                <h3 className="text-2xl font-bold text-foreground mb-3 tracking-tight">
                  {plan.name}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed font-light">
                  {plan.description}
                </p>
              </div>

              <div className="mb-10">
                <div className="flex items-baseline gap-1.5">
                  <span className={`text-5xl font-extrabold tracking-tighter ${plan.popular ? "text-glow" : "text-foreground"}`}>
                    {billingCycle === "monthly"
                      ? plan.price.monthly
                      : plan.price.yearly}
                  </span>
                  <span className="text-muted-foreground font-medium text-sm uppercase tracking-widest">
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
                        className={`mt-1 w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${plan.popular ? "bg-primary/20 text-primary" : "bg-white/10 text-muted-foreground group-hover:text-foreground"}`}
                      >
                        <Check
                          className="w-3 h-3"
                        />
                      </div>
                      <span className="text-[15px] text-muted-foreground font-light leading-tight group-hover:text-foreground transition-colors">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                size="lg"
                variant={plan.popular ? "default" : "outline"}
                className={`w-full rounded-2xl h-14 text-base font-bold transition-all duration-300 ${
                  plan.popular
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(var(--color-primary),0.3)] hover:shadow-[0_0_40px_rgba(var(--color-primary),0.5)] border-0"
                    : "border border-white/10 hover:border-white/30 hover:bg-white/5 bg-transparent text-foreground"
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
