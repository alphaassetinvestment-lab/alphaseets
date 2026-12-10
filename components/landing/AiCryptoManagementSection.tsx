"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AiCryptoManagementSection() {
  const [activeStrategy, setActiveStrategy] = useState<"balanced" | "conservative" | "alpha">("balanced");
  const [allocationAmount, setAllocationAmount] = useState<number>(10000);

  const strategies = [
    {
      id: "conservative" as const,
      name: "Capital Preservation",
      rateText: "14.5% APY",
      rateAnnual: 14.5,
      drawdownRisk: "< 0.5%",
      description:
        "Stablecoin-anchored treasury strategy backed by USDT reserves, institutional liquidity pools, and low-volatility yield.",
      assets: [
        { name: "USDT / USDC", share: 60, color: "#D4AF37" },
        { name: "BTC", share: 25, color: "#09090B" },
        { name: "ETH", share: 15, color: "#71717A" },
      ],
    },
    {
      id: "balanced" as const,
      name: "Balanced Multi-Asset",
      rateText: "32.8% APY",
      rateAnnual: 32.8,
      drawdownRisk: "Dynamic Shield",
      description:
        "Systematic quarterly and threshold-based rebalancing across major digital assets to capture upside while hedging downside risk.",
      assets: [
        { name: "BTC", share: 35, color: "#09090B" },
        { name: "ETH", share: 25, color: "#D4AF37" },
        { name: "USDT", share: 20, color: "#94741C" },
        { name: "SOL", share: 12, color: "#71717A" },
        { name: "XRP", share: 8, color: "#D4D4D8" },
      ],
    },
    {
      id: "alpha" as const,
      name: "Dynamic Growth",
      rateText: "56.4% APY",
      rateAnnual: 56.4,
      drawdownRisk: "Stop-Matrix",
      description:
        "Active cross-chain liquidity routing and disciplined yield harvesting engineered for higher-velocity capital allocators.",
      assets: [
        { name: "SOL", share: 35, color: "#D4AF37" },
        { name: "ETH", share: 30, color: "#09090B" },
        { name: "BTC", share: 20, color: "#71717A" },
        { name: "USDT", share: 15, color: "#D4D4D8" },
      ],
    },
  ];

  const current = strategies.find((s) => s.id === activeStrategy) || strategies[1];
  const monthlyYield = (allocationAmount * (current.rateAnnual / 100)) / 12;
  const total1Year = allocationAmount + allocationAmount * (current.rateAnnual / 100);
  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <section id="ai-management" className="py-24 sm:py-28 bg-[#FAF9F6] text-[#0B0B0D] border-b border-[#EAE8E1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94741C] mb-3">
              Structured Portfolios
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0B0D]">
              Multi-Asset Wealth Strategies
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-[#E7E5DF] w-full sm:w-fit">
            {strategies.map((strat) => (
              <button
                key={strat.id}
                onClick={() => setActiveStrategy(strat.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeStrategy === strat.id
                    ? "bg-[#09090B] text-white font-semibold"
                    : "text-[#52525B] hover:text-[#0B0B0D]"
                }`}
              >
                {strat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E7E5DF] p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-bold text-[#0B0B0D] tracking-tight">
                  {current.name}
                </h3>
                <span className="text-xl font-bold font-mono text-[#94741C]">
                  {current.rateText}
                </span>
              </div>

              <p className="text-sm text-[#52525B] leading-relaxed max-w-lg">
                {current.description}
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#71717A]">
                <span>Target Allocation</span>
                <span className="font-mono">Risk Profile: {current.drawdownRisk}</span>
              </div>

              <div className="h-2.5 rounded-full overflow-hidden flex bg-[#F4F4F5]">
                {current.assets.map((asset, i) => (
                  <div
                    key={i}
                    style={{ width: `${asset.share}%`, backgroundColor: asset.color }}
                    className="h-full border-r border-white last:border-0 transition-all duration-300"
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#52525B]">
                {current.assets.map((asset, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }} />
                    <span className="text-[#0B0B0D] font-medium">{asset.name}</span>
                    <span className="font-mono text-[#71717A]">{asset.share}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-2xl bg-[#09090B] text-white p-8 flex flex-col justify-between space-y-8 shadow-lg">
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label htmlFor="ai-capital-slider" className="text-xs text-[#A1A1AA]">
                    Capital Allocation
                  </label>
                  <span className="text-xl font-bold font-mono text-white">
                    ${allocationAmount.toLocaleString()}
                  </span>
                </div>

                <input
                  id="ai-capital-slider"
                  type="range"
                  min={500}
                  max={100000}
                  step={500}
                  value={allocationAmount}
                  onChange={(e) => setAllocationAmount(Number(e.target.value))}
                  className="w-full h-1.5 bg-[#27272A] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-[11px] text-[#A1A1AA] mb-1">Est. Monthly Yield</p>
                  <p className="text-lg font-bold font-mono text-[#D4AF37]">
                    +${fmt(monthlyYield)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#A1A1AA] mb-1">12-Month Total</p>
                  <p className="text-lg font-bold font-mono text-white">
                    ${fmt(total1Year)}
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/dashboard"
              className="w-full h-11 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors no-underline"
            >
              <span>Deploy Capital</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
