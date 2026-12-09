"use client";

import Link from "next/link";
import { Landmark, Cpu, Shield, ArrowUpRight } from "lucide-react";

export default function ServicesSection() {
  const services = [
    {
      title: "Collateralized Loans",
      description:
        "Unlock up to 70% LTV liquidity and executive credit lines against verified holdings without liquidating your core portfolio.",
      icon: Landmark,
      ctaText: "Explore Credit",
      ctaHref: "/dashboard",
    },
    {
      title: "AI Portfolio Management",
      description:
        "Autonomous multi-asset rebalancing across BTC, ETH, SOL, XRP, and ATFC with continuous risk-adjusted yield optimization.",
      icon: Cpu,
      ctaText: "View Strategies",
      ctaHref: "/#ai-management",
    },
    {
      title: "Downside Crash Shield",
      description:
        "Sub-second volatility detection automatically rotates vulnerable exposure into stablecoins during drawdowns and re-enters on recovery.",
      icon: Shield,
      ctaText: "How It Works",
      ctaHref: "/how-it-works",
    },
  ];

  return (
    <section id="services" className="py-24 sm:py-28 border-b border-[#1A1A1E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-16">
          <p className="hm-section-label mb-3">Core Protocol</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F3EF]">
            Three disciplines. One unified platform.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="rounded-2xl bg-[#111113] border border-[#202024] hover:border-[#2E2E34] p-8 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#18181B] border border-[#26262B] flex items-center justify-center text-[#D4AF37]">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-lg font-semibold text-[#F4F3EF] tracking-tight">
                    {svc.title}
                  </h3>

                  <p className="text-sm text-[#9F9EA4] leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-8">
                  <Link
                    href={svc.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37] hover:text-[#E2C269] transition-colors no-underline"
                  >
                    <span>{svc.ctaText}</span>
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
