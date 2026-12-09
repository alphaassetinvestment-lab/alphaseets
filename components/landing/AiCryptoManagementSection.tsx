"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Cpu, ArrowUpRight, ShieldCheck, RefreshCw, CheckCircle2, Lock
} from "lucide-react";

export default function AiCryptoManagementSection() {
  const [activeStrategy, setActiveStrategy] = useState<"balanced" | "conservative" | "alpha">("balanced");
  const [allocationAmount, setAllocationAmount] = useState<number>(5000);

  const strategies = [
    {
      id: "conservative" as const,
      tag: "Shield Mode · Conservative",
      name: "Capital Preservation AI",
      rateText: "14.5% APY",
      rateAnnual: 14.5,
      frequency: "Daily Compound",
      drawdownRisk: "< 0.5%",
      description: "Optimized for minimal volatility with continuous stablecoin hedging, ATFC sovereign trust anchoring, and risk-free automated arbitrage.",
      assets: [
        { name: "ATFC (Sovereign Escrow)", share: 50, color: "#D4AF37" },
        { name: "USDT / USDC", share: 30, color: "#755913" },
        { name: "Bitcoin (BTC)", share: 20, color: "#F2D06B" },
      ],
      features: [
        "Instant zero-delay conversion to stable collateral on market dips",
        "Double-entry cryptographic ledger verification on every rebalance",
        "Guaranteed 100% principal protection with zero liquidation risk",
      ],
    },
    {
      id: "balanced" as const,
      tag: "Recommended · Balanced",
      name: "Multi-Asset Alpha AI",
      rateText: "32.8% APY",
      rateAnnual: 32.8,
      frequency: "Sub-Second Adaptive",
      drawdownRisk: "Dynamic Crash Shield",
      featured: true,
      description: "Autonomous neural network rebalancing across the top digital assets. Captures high-momentum market swings while actively hedging downside tail-risk.",
      assets: [
        { name: "Bitcoin (BTC)", share: 30, color: "#D4AF37" },
        { name: "Ethereum (ETH)", share: 25, color: "#F2D06B" },
        { name: "American Trust (ATFC)", share: 20, color: "#B89225" },
        { name: "Solana (SOL)", share: 15, color: "#755913" },
        { name: "Ripple (XRP)", share: 10, color: "#4A370B" },
      ],
      features: [
        "Sub-second order-book telemetry across tier-1 liquidity venues",
        "Automated dip buying and profit sweep into secure cold vaults",
        "Company house loan credit facility eligibility for active allocators",
      ],
    },
    {
      id: "alpha" as const,
      tag: "High Velocity · Momentum",
      name: "Dynamic Yield Optimizer AI",
      rateText: "56.4% APY",
      rateAnnual: 56.4,
      frequency: "Block-by-Block Execution",
      drawdownRisk: "Algorithmic Stop-Matrix",
      description: "High-frequency cross-chain arbitrage, DEX liquidity routing, and automated yield harvesting for experienced crypto capital allocators.",
      assets: [
        { name: "Solana (SOL)", share: 35, color: "#F2D06B" },
        { name: "Ethereum (ETH)", share: 30, color: "#D4AF37" },
        { name: "Bitcoin (BTC)", share: 20, color: "#96741A" },
        { name: "ATFC Escrow", share: 15, color: "#4A370B" },
      ],
      features: [
        "Cross-chain flash arbitrage execution with sub-cent gas overhead",
        "Autonomous MEV protection and anti-sandwich execution guards",
        "Direct API webhook notifications and customizable risk limits",
      ],
    },
  ];

  const currentStrategy = strategies.find((s) => s.id === activeStrategy) || strategies[1];
  const estimatedMonthlyYield = (allocationAmount * (currentStrategy.rateAnnual / 100)) / 12;
  const estimatedYearlyYield = allocationAmount * (currentStrategy.rateAnnual / 100);
  const totalValuation1Year = allocationAmount + estimatedYearlyYield;

  const fmt = (n: number) => n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <section id="ai-management" className="py-24 border-t border-[#25252E] bg-[#0A0A0C] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="mb-12 max-w-2xl">
          <p className="hm-section-label mb-4">
            <span>Autonomous Wealth Infrastructure</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
            AI Cryptocurrency{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">Management System.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            Eliminate emotional trading, human error, and manual guesswork. Our autonomous neural protocol executes multi-asset rebalancing, crash protection, and optimal yield harvesting around the clock.
          </p>
        </div>

        {/* Strategy Selector Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8 p-1.5 rounded-[12px] bg-[#111115] border border-[#25252E] w-fit">
          {strategies.map((strat) => (
            <button
              key={strat.id}
              onClick={() => setActiveStrategy(strat.id)}
              className={`px-4 py-2.5 rounded-[8px] text-xs font-semibold transition-all cursor-pointer ${
                activeStrategy === strat.id
                  ? "bg-gradient-to-r from-[#E5C158] to-[#D4AF37] text-[#0A0A0C] font-bold shadow-xs"
                  : "text-[#A8A49B] hover:text-[#F5F2EA] hover:bg-[#1A1A22]"
              }`}
            >
              {strat.name}
            </button>
          ))}
        </div>

        {/* Main Strategy Display Card */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 items-stretch mb-12">
          
          {/* LEFT: Strategy Specs & Asset Breakdown */}
          <div className="bg-[#111115] border border-[#25252E] rounded-[16px] p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] text-[#F2D06B] bg-[#D4AF37]/12 border border-[#D4AF37]/30 px-3 py-1 rounded-full">
                  {currentStrategy.tag}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A8A49B]">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                  Telemetry: {currentStrategy.frequency}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-[#F5F2EA] tracking-tight mb-2">
                {currentStrategy.name}
              </h3>
              <p className="text-sm text-[#A8A49B] leading-relaxed mb-6">
                {currentStrategy.description}
              </p>

              {/* Asset Allocation Weight Bar */}
              <div className="space-y-3 mb-6 p-4 rounded-[12px] bg-[#0D0D11] border border-[#25252E]">
                <div className="flex items-center justify-between text-xs font-bold text-[#F5F2EA]">
                  <span>AI Portfolio Allocation Weight</span>
                  <span className="font-mono text-[#D4AF37]">100% Non-Custodial</span>
                </div>

                <div className="h-3 rounded-full overflow-hidden flex bg-[#1C1C24]">
                  {currentStrategy.assets.map((asset, i) => (
                    <div
                      key={i}
                      style={{ width: `${asset.share}%`, backgroundColor: asset.color }}
                      title={`${asset.name}: ${asset.share}%`}
                      className="h-full border-r border-[#0A0A0C]/40 last:border-0 transition-all duration-300"
                    />
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] text-[#A8A49B]">
                  {currentStrategy.assets.map((asset, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: asset.color }} />
                      <span className="font-medium text-[#F5F2EA]">{asset.name}:</span>
                      <span className="font-mono font-bold text-[#D4AF37]">{asset.share}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Features list */}
              <ul className="space-y-2.5 text-xs text-[#D6D2C9]">
                {currentStrategy.features.map((feat, i) => (
                  <li key={i} className="flex items-start gap-2.5 leading-snug">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-[#25252E] flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-wider font-mono text-[#6F6C65] block">Max Historical Drawdown</span>
                <span className="text-sm font-bold text-[#F5F2EA] font-mono">{currentStrategy.drawdownRisk}</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] uppercase tracking-wider font-mono text-[#6F6C65] block">Target AI Net Rate</span>
                <span className="text-xl font-black font-mono text-[#F2D06B]">{currentStrategy.rateText}</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Interactive AI Allocation Calculator */}
          <div className="bg-gradient-to-b from-[#17140D] via-[#111115] to-[#0D0D11] text-[#F5F2EA] rounded-[16px] border border-[#D4AF37]/35 p-8 shadow-2xl flex flex-col justify-between relative overflow-hidden">
            
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#D4AF37]/12 blur-3xl pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-[#D4AF37]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#F2D06B]">
                    Live AI Yield Simulator
                  </span>
                </div>
                <span className="text-xs text-[#A8A49B] font-mono">100% Real-Time</span>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label htmlFor="ai-capital-slider" className="text-xs font-bold text-[#A8A49B] uppercase tracking-wider">
                    Managed Capital
                  </label>
                  <span className="text-xl font-bold font-mono text-[#F5F2EA]">
                    ${allocationAmount.toLocaleString()} <span className="text-xs font-normal text-[#A8A49B]">USD</span>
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
                  className="w-full h-2 bg-[#25252E] rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                />

                <div className="flex justify-between text-[11px] font-mono text-[#6F6C65] mt-1.5">
                  <span>$500 Min</span>
                  <span>$50,000</span>
                  <span>$100,000+ VIP</span>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="p-4 rounded-[12px] bg-[#0A0A0C]/70 border border-[#D4AF37]/20 flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase font-mono text-[#A8A49B] block">Estimated Monthly Yield</span>
                    <span className="text-xs text-[#6F6C65]">Compounded Automatically</span>
                  </div>
                  <span className="text-xl font-black font-mono text-[#F2D06B]">
                    +${fmt(estimatedMonthlyYield)}
                  </span>
                </div>

                <div className="p-4 rounded-[12px] bg-[#0A0A0C]/70 border border-[#25252E] flex items-center justify-between">
                  <div>
                    <span className="text-[11px] uppercase font-mono text-[#A8A49B] block">12-Month Projected Growth</span>
                    <span className="text-xs text-[#6F6C65]">Principal + AI Surplus</span>
                  </div>
                  <span className="text-xl font-black font-mono text-[#F5F2EA]">
                    ${fmt(totalValuation1Year)}
                  </span>
                </div>
              </div>
            </div>

            <div className="relative z-10 pt-6 mt-6 border-t border-[#D4AF37]/20">
              <Link
                href="/dashboard"
                className="w-full min-h-[48px] rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-sm font-bold flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(212,175,55,0.28)] transition-all hover:-translate-y-0.5 active:translate-y-0 no-underline"
              >
                <span>Deploy to AI Management</span>
                <ArrowUpRight className="w-4 h-4 text-[#0A0A0C]" />
              </Link>
              <p className="text-[11px] text-center text-[#6F6C65] mt-2.5">
                Non-custodial custody · Zero lockup penalty on principal
              </p>
            </div>

          </div>

        </div>

        {/* 3 Core System Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="p-6 rounded-[14px] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/35 transition-colors">
            <div className="w-10 h-10 rounded-[10px] bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] mb-4">
              <RefreshCw className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-[#F5F2EA] text-base mb-1.5">Autonomous Rebalancing</h4>
            <p className="text-xs text-[#A8A49B] leading-relaxed">
              When market conditions fluctuate, the AI re-weights portfolio assets in sub-second intervals to lock in gains and prevent capital depreciation.
            </p>
          </div>

          <div className="p-6 rounded-[14px] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/35 transition-colors">
            <div className="w-10 h-10 rounded-[10px] bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] mb-4">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-[#F5F2EA] text-base mb-1.5">24/7 Crash Shield</h4>
            <p className="text-xs text-[#A8A49B] leading-relaxed">
              Order-book anomalies trigger instantaneous conversion into sovereign ATFC and dollar-pegged stablecoins before market dips cascade.
            </p>
          </div>

          <div className="p-6 rounded-[14px] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/35 transition-colors">
            <div className="w-10 h-10 rounded-[10px] bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] mb-4">
              <Lock className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-[#F5F2EA] text-base mb-1.5">Non-Custodial Security</h4>
            <p className="text-xs text-[#A8A49B] leading-relaxed">
              Assets reside in cryptographic smart contracts. The AI engine holds execution authorization only—withdrawal keys remain solely with the investor.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
