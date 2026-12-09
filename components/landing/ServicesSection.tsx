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
      title: "Structured Portfolio Management",
      description:
        "Disciplined multi-asset rebalancing across BTC, ETH, SOL, XRP, and USDT with systematic risk-adjusted yield optimization.",
      icon: Cpu,
      ctaText: "View Portfolios",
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
    <section id="services" className="py-24 sm:py-28 bg-white text-[#0B0B0D] border-b border-[#EAE8E1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="max-w-xl mb-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94741C] mb-3">
            Core Protocol
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0B0D]">
            Three disciplines. One unified platform.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.map((svc) => {
            const Icon = svc.icon;
            return (
              <div
                key={svc.title}
                className="rounded-2xl bg-[#FAF9F6] border border-[#E7E5DF] hover:border-[#D4AF37] p-8 flex flex-col justify-between transition-colors"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#09090B] flex items-center justify-center text-[#D4AF37]">
                    <Icon className="w-4 h-4" />
                  </div>

                  <h3 className="text-lg font-semibold text-[#0B0B0D] tracking-tight">
                    {svc.title}
                  </h3>

                  <p className="text-sm text-[#52525B] leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                <div className="pt-8">
                  <Link
                    href={svc.ctaHref}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#94741C] hover:text-[#0B0B0D] transition-colors no-underline"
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
