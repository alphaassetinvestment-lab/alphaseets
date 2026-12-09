"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { Check, ArrowRight, Zap, ChevronLeft, ChevronRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

const DEFAULT_PLANS = [
  {
    id: "1",
    name: "Regular Package",
    rate: "5.0%",
    interval: "week",
    cycle: "Weekly for 8 Weeks",
    min: "$500",
    max: "$20,000",
    featured: false,
    badge: "Starter Tier",
    features: [
      "5.0% Guaranteed Weekly Return",
      "Principal Returned at End (8 Weeks)",
      "Instant Crypto & Fiat Withdrawals",
      "Multi-Asset Liquidity Allocation",
      "Standard 24/7 Investor Support",
    ],
  },
  {
    id: "2",
    name: "Premium Package",
    rate: "8.5%",
    interval: "week",
    cycle: "Weekly for 16 Weeks",
    min: "$20,000",
    max: "$5,000,000",
    featured: true,
    badge: "Most Popular",
    features: [
      "8.5% High-Yield Weekly Return",
      "Principal Returned at End (16 Weeks)",
      "Prioritized Instant Liquidity Withdrawals",
      "Dedicated Private Wealth Executive",
      "Institutional Multi-Sig Cold Vault Custody",
    ],
  },
];

export default function PlanCards() {
  const [plans, setPlans] = useState<any[]>(DEFAULT_PLANS);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleScroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 360;
      scrollRef.current.scrollBy({
        left: dir === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase
        .from("investment_plans")
        .select("*")
        .eq("is_active", true)
        .order("min_amount", { ascending: true });

      if (data && data.length > 0) {
        const formatted = data.map((p: any) => {
          const isWeekly = Number(p.payout_interval_hours) === 168 || (p.description || "").toLowerCase().includes("week");
          const intervalText = isWeekly ? "Weekly" : "Daily";
          const cycleText = isWeekly ? `Weekly for ${p.total_payout_periods} Weeks` : `${p.total_payout_periods} Days`;
          const isElite = (p.name || "").toLowerCase().includes("elite");

          const customFeatures = [];
          customFeatures.push(`${p.roi_percentage}% ${intervalText} Return`);
          if (isElite) {
            customFeatures.push("🏠 Company House Loan Eligibility (Pay in Installments)");
          }
          customFeatures.push(p.capital_back ? "Principal Returned at End" : "Compounded Returns");
          customFeatures.push("Instant Payout Withdrawals");
          customFeatures.push(isElite || Number(p.min_amount) >= 50000 ? "VIP Personal Wealth Advisor" : "Multi-Tier Referral Commission");

          return {
            id: p.id,
            name: p.name,
            rate: `${p.roi_percentage}%`,
            cycle: cycleText,
            interval: intervalText,
            min: `$${Number(p.min_amount).toLocaleString()}`,
            max: `$${Number(p.max_amount).toLocaleString()}`,
            featured: p.badge === "Most Popular" || isElite || (p.name || "").includes("Gold"),
            badge: p.badge || (isElite ? "Exclusive" : "Active Plan"),
            features: customFeatures,
          };
        });
        setPlans(formatted);
      }
    })();
  }, []);

  return (
    <section id="plans" className="py-24 border-b border-[#25252E] relative bg-[#111115]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#25252E] bg-[#16161C] text-[#F2D06B] mb-3 shadow-2xs">
              <Zap className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Investment Opportunities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#F5F2EA] tracking-tight">
              Choose Your <span className="text-[#F2D06B]">Investment Plan</span>
            </h2>
            <p className="text-[#A8A49B] text-sm mt-2 font-normal max-w-xl">
              Select a tailored investment strategy that fits your budget and earning goals.
            </p>
          </div>

          {/* Carousel Navigation Controls (shown when > 2 plans) */}
          {plans.length > 2 && (
            <div className="flex items-center gap-3 self-start md:self-end">
              <span className="text-xs text-[#A8A49B] font-medium hidden sm:inline">
                Swipe or use controls to explore tiers →
              </span>
              <div className="flex items-center space-x-1.5 bg-[#16161C] p-1 rounded-xl border border-[#25252E]">
                <button
                  type="button"
                  onClick={() => handleScroll("left")}
                  aria-label="Scroll left"
                  className="w-8 h-8 rounded-lg bg-[#111115] text-[#F2D06B] flex items-center justify-center border border-[#25252E] shadow-2xs hover:bg-[#16161C] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll("right")}
                  aria-label="Scroll right"
                  className="w-8 h-8 rounded-lg bg-[#111115] text-[#F2D06B] flex items-center justify-center border border-[#25252E] shadow-2xs hover:bg-[#16161C] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Responsive Cards Container */}
        <div
          ref={scrollRef}
          className={
            plans.length <= 2
              ? "grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto pb-6 pt-3"
              : "flex gap-5 overflow-x-auto pb-6 pt-3 px-1 scroll-smooth snap-x snap-mandatory scrollbar-none"
          }
          style={plans.length > 2 ? { scrollbarWidth: "none", msOverflowStyle: "none" } : undefined}
        >
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`w-full relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-200 ${
                plans.length > 2 ? "w-[300px] sm:w-[340px] flex-shrink-0 snap-start" : ""
              } ${
                plan.featured
                  ? "bg-[#0A0A0C] text-white shadow-xl border border-[#D4AF37]/30"
                  : "bg-[#111115] border border-[#25252E] shadow-xs hover:border-[#D4AF37]/50"
              }`}
            >
              {/* Badge */}
              {plan.featured && (
                <div className="absolute -top-3 left-6 bg-[#19160E] text-[#D4AF37] font-bold text-[10px] uppercase tracking-wider px-3 py-0.5 rounded-full shadow-xs border border-[#D4AF37]/40">
                  ⚡ {plan.badge}
                </div>
              )}
              {!plan.featured && (
                <div className="absolute top-5 right-5">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#16161C] text-[#F2D06B] border border-[#25252E]">{plan.badge}</span>
                </div>
              )}

              {/* Plan Name & Rate */}
              <div>
                <h3 className={`text-[17px] font-bold mb-3 ${plan.featured ? "text-white" : "text-[#F5F2EA]"}`}>
                  {plan.name}
                </h3>

                <div className={`rounded-xl p-3.5 mb-5 ${plan.featured ? "bg-[#111115] border border-[#D4AF37]/30" : "bg-[#f8fcfc] border border-[#25252E]"}`}>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-3xl sm:text-4xl font-black font-mono tracking-tight ${plan.featured ? "text-[#D4AF37]" : "text-[#F5F2EA]"}`}>
                      {plan.rate}
                    </span>
                    <span className={`text-xs font-medium ${plan.featured ? "text-[#D6D2C9]" : "text-[#A8A49B]"}`}>
                      / {plan.interval?.toLowerCase() || "week"}
                    </span>
                  </div>
                  <div className={`text-[11px] mt-1 font-normal ${plan.featured ? "text-[#D6D2C9]" : "text-[#A8A49B]"}`}>
                    {plan.cycle} · Capital Returned ✓
                  </div>
                </div>

                {/* Min/Max */}
                <div className={`space-y-1 mb-5 text-xs font-mono tabular-nums ${plan.featured ? "text-[#D6D2C9]" : "text-[#A8A49B]"}`}>
                  <div className={`flex justify-between py-1 border-b ${plan.featured ? "border-[#D4AF37]/30" : "border-[#25252E]/60"}`}>
                    <span>Min. Deposit</span>
                    <span className={`font-bold ${plan.featured ? "text-white" : "text-[#F5F2EA]"}`}>{plan.min}</span>
                  </div>
                  <div className={`flex justify-between py-1 border-b ${plan.featured ? "border-[#D4AF37]/30" : "border-[#25252E]/60"}`}>
                    <span>Max. Deposit</span>
                    <span className={`font-bold ${plan.featured ? "text-white" : "text-[#F5F2EA]"}`}>{plan.max}</span>
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feat: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-2">
                      <div className={`w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0 ${
                        plan.featured ? "bg-[#19160E] text-[#D4AF37]" : "bg-[#16161C] text-[#F2D06B] border border-[#25252E]"
                      }`}>
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span className={`text-xs ${plan.featured ? "text-[#d9eef0]" : "text-[#A8A49B]"}`}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA */}
              <Link
                href="/register"
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
                  plan.featured
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#B89225] hover:from-[#E5C158] hover:to-[#D4AF37] text-[#F5F2EA] shadow-md shadow-[#D4AF37]/20"
                    : "bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] text-[#0A0A0C] hover:brightness-110"
                }`}
              >
                <span>Invest Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
