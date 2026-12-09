"use client";

import Link from "next/link";
import { Landmark, Cpu, ShieldAlert, ArrowUpRight, Check } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      num: "01",
      badge: "Lending Rails",
      title: "Offer Loans",
      subtitle: "Collateralized credit and company house loan financing.",
      description:
        "Access instant capital liquidity and corporate loan facilities without liquidating your core crypto portfolio. Borrow against verified deposits with zero prepayment penalties.",
      features: [
        "Up to 70% Loan-to-Value (LTV) on verified assets",
        "Company house loan eligibility for executive tiers",
        "Instant wallet disbursement upon collateral escrow",
      ],
      icon: Landmark,
      footText: "Borrow Capital",
      ctaHref: "/dashboard",
    },
    {
      num: "02",
      badge: "Autonomous Engine",
      title: "AI Cryptocurrency Management System",
      subtitle: "Autonomous multi-asset rebalancing and yield optimization.",
      description:
        "Deploy capital into our proprietary neural management engine. It continuously tracks on-chain liquidity, executes automated rebalancing across top assets (BTC, ETH, SOL, XRP, ATFC), and maximizes risk-adjusted returns 24/7 with zero emotional bias.",
      features: [
        "Dynamic multi-asset rebalancing across BTC, ETH, SOL, XRP & ATFC",
        "Algorithmic arbitrage and predictive liquidity routing",
        "100% Non-custodial execution with continuous telemetry",
      ],
      icon: Cpu,
      footText: "Explore AI System",
      ctaHref: "/#ai-management",
      featured: true,
    },
    {
      num: "03",
      badge: "AI Risk Engine",
      title: "Protection Against Liquidity",
      subtitle: "24/7 autonomous downside crash & dip protection.",
      description:
        "Never suffer devastating portfolio drawdowns again. Our sub-second AI telemetry detects market crashes, converts assets to stablecoins instantly, and automatically re-enters on recovery.",
      features: [
        "24/7 autonomous order-book & volatility telemetry",
        "Zero-delay automated swap to USDC/USDT on dips",
        "100% Non-custodial with zero withdrawal permissions",
      ],
      icon: ShieldAlert,
      footText: "Shield Liquidity",
      ctaHref: "/how-it-works",
    },
  ];

  return (
    <section id="services" className="py-24 border-t border-[#25252E] bg-[#0A0A0C] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-14 max-w-2xl">
          <p className="hm-section-label mb-4">
            <span>Three Core Services · One Sovereign Rail</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
            Three services, engineered for{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">discerning capital.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            From flexible collateral loans to high-yield investment compounding and autonomous crash protection, our AI platform manages your entire wealth lifecycle.
          </p>
        </div>

        {/* 3-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.num}
                className={`flex flex-col justify-between rounded-[16px] border p-7 transition-all duration-200 hover:-translate-y-1 ${
                  svc.featured
                    ? "bg-gradient-to-b from-[#19160E] via-[#121216] to-[#111115] border-[#D4AF37]/45 shadow-[0_14px_40px_rgba(212,175,55,0.12)]"
                    : "bg-[#111115] border-[#25252E] hover:border-[#D4AF37]/40 hover:shadow-[0_14px_34px_rgba(0,0,0,0.6)]"
                }`}
              >
                <div>
                  {/* Header: Icon Box + Large Number */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-11 h-11 rounded-[12px] bg-[#D4AF37]/12 border border-[#D4AF37]/30 flex items-center justify-center text-[#F2D06B]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-mono text-sm font-bold text-[#D4AF37]/70">
                      {svc.num}
                    </span>
                  </div>

                  <div className="text-[11px] font-mono font-bold uppercase tracking-[0.14em] text-[#D4AF37] mb-2">
                    {svc.badge}
                  </div>

                  <h3 className="text-2xl font-bold tracking-[-0.025em] text-[#F5F2EA] mb-2 leading-snug">
                    {svc.title}
                  </h3>

                  <p className="text-sm font-semibold text-[#E8E2D2] mb-3 leading-snug">
                    {svc.subtitle}
                  </p>

                  <p className="text-xs sm:text-[13px] text-[#A8A49B] leading-relaxed mb-6 font-normal">
                    {svc.description}
                  </p>

                  {/* Features checklist */}
                  <div className="space-y-2.5 pt-4 border-t border-[#25252E] mb-6">
                    {svc.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-[#D6D2C9]">
                        <div className="w-4 h-4 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center shrink-0 mt-0.5 text-[#F2D06B]">
                          <Check className="w-2.5 h-2.5" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="pt-4 border-t border-[#25252E] flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em]">
                  <Link
                    href={svc.ctaHref}
                    className="flex items-center gap-1.5 text-[#F2D06B] hover:text-[#FBF5E6] transition-colors no-underline"
                  >
                    <span>{svc.footText}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
