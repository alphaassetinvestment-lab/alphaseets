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
        "Stablecoin-anchored hedging with ATFC reserve backing and low-volatility automated arbitrage.",
      assets: [
        { name: "ATFC", share: 50, color: "#D4AF37" },
        { name: "USDT / USDC", share: 30, color: "#68676E" },
        { name: "BTC", share: 20, color: "#F4F3EF" },
      ],
    },
    {
      id: "balanced" as const,
      name: "Multi-Asset Alpha",
      rateText: "32.8% APY",
      rateAnnual: 32.8,
      drawdownRisk: "Dynamic Shield",
      description:
        "Autonomous rebalancing across top digital assets designed to capture momentum while hedging tail-risk.",
      assets: [
        { name: "BTC", share: 30, color: "#D4AF37" },
        { name: "ETH", share: 25, color: "#E2C269" },
        { name: "ATFC", share: 20, color: "#94741C" },
        { name: "SOL", share: 15, color: "#68676E" },
        { name: "XRP", share: 10, color: "#3F3F46" },
      ],
    },
    {
      id: "alpha" as const,
      name: "Dynamic Yield",
      rateText: "56.4% APY",
      rateAnnual: 56.4,
      drawdownRisk: "Stop-Matrix",
      description:
        "High-velocity cross-chain liquidity routing and automated yield harvesting for active allocators.",
      assets: [
        { name: "SOL", share: 35, color: "#D4AF37" },
        { name: "ETH", share: 30, color: "#E2C269" },
        { name: "BTC", share: 20, color: "#68676E" },
        { name: "ATFC", share: 15, color: "#3F3F46" },
      ],
    },
  ];

  const current = strategies.find((s) => s.id === activeStrategy) || strategies[1];
  const monthlyYield = (allocationAmount * (current.rateAnnual / 100)) / 12;
  const total1Year = allocationAmount + allocationAmount * (current.rateAnnual / 100);
  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <section id="ai-management" className="py-24 sm:py-28 border-b border-[#1A1A1E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="hm-section-label mb-3">Autonomous Engine</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F3EF]">
              AI Portfolio Management
            </h2>
          </div>

          {/* Clean Tab Switcher */}
          <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#111113] border border-[#202024] w-fit">
            {strategies.map((strat) => (
              <button
                key={strat.id}
                onClick={() => setActiveStrategy(strat.id)}
                className={`px-3.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  activeStrategy === strat.id
                    ? "bg-[#D4AF37] text-[#09090B] font-semibold"
                    : "text-[#9F9EA4] hover:text-[#F4F3EF]"
                }`}
              >
                {strat.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Strategy Breakdown */}
          <div className="lg:col-span-7 rounded-2xl bg-[#111113] border border-[#202024] p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-2xl font-bold text-[#F4F3EF] tracking-tight">
                  {current.name}
                </h3>
                <span className="text-xl font-bold font-mono text-[#D4AF37]">
                  {current.rateText}
                </span>
              </div>

              <p className="text-sm text-[#9F9EA4] leading-relaxed max-w-lg">
                {current.description}
              </p>
            </div>

            {/* Clean Allocation Bar */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-[#68676E]">
                <span>Target Allocation</span>
                <span className="font-mono">Risk Profile: {current.drawdownRisk}</span>
              </div>

              <div className="h-2 rounded-full overflow-hidden flex bg-[#1A1A1E]">
                {current.assets.map((asset, i) => (
                  <div
                    key={i}
                    style={{ width: `${asset.share}%`, backgroundColor: asset.color }}
                    className="h-full border-r border-[#09090B] last:border-0 transition-all duration-300"
                  />
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-[#9F9EA4]">
                {current.assets.map((asset, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: asset.color }} />
                    <span className="text-[#F4F3EF] font-medium">{asset.name}</span>
                    <span className="font-mono text-[#68676E]">{asset.share}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Minimal Yield Estimator */}
          <div className="lg:col-span-5 rounded-2xl bg-[#111113] border border-[#202024] p-8 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline justify-between mb-3">
                  <label htmlFor="ai-capital-slider" className="text-xs text-[#9F9EA4]">
                    Capital Allocation
                  </label>
                  <span className="text-xl font-bold font-mono text-[#F4F3EF]">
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
                  className="w-full h-1.5 bg-[#222226] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#1E1E22]">
                <div>
                  <p className="text-[11px] text-[#68676E] mb-1">Est. Monthly Yield</p>
                  <p className="text-lg font-bold font-mono text-[#D4AF37]">
                    +${fmt(monthlyYield)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-[#68676E] mb-1">12-Month Total</p>
                  <p className="text-lg font-bold font-mono text-[#F4F3EF]">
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
