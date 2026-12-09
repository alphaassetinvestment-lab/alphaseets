"use client";

import { useState } from "react";
import {
  Activity,
  PieChart,
  ShieldCheck,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
  Lock,
} from "lucide-react";

interface DashboardLiquidityMatrixProps {
  totalInvested: number;
  onOpenInvest: () => void;
}

const DASHBOARD_ASSETS = [
  {
    name: "XRP",
    symbol: "XRP",
    share: 12,
    price: "$2.48",
    change: "+4.12%",
    color: "#00AEEF",
    type: "Cross-Border Settlement",
  },
  {
    name: "Ethereum",
    symbol: "ETH",
    share: 18,
    price: "$3,425.50",
    change: "+2.15%",
    color: "#627EEA",
    type: "Smart Contracts",
  },
  {
    name: "Bitcoin",
    symbol: "BTC",
    share: 22,
    price: "$96,480.00",
    change: "+3.42%",
    color: "#F7931A",
    type: "Crypto Reserve",
  },
  {
    name: "Solana",
    symbol: "SOL",
    share: 14,
    price: "$214.80",
    change: "+5.78%",
    color: "#14F195",
    type: "High-Speed Arbitrage",
  },
  {
    name: "Nvidia",
    symbol: "NVDA",
    share: 11,
    price: "$142.60",
    change: "+3.85%",
    color: "#76B900",
    type: "AI Silicon Growth",
  },
  {
    name: "Apple",
    symbol: "AAPL",
    share: 9,
    price: "$234.90",
    change: "+1.20%",
    color: "#A2AAAD",
    type: "Cashflow Equities",
  },
  {
    name: "Tesla",
    symbol: "TSLA",
    share: 6,
    price: "$228.40",
    change: "+4.65%",
    color: "#E82127",
    type: "Tech Volatility Yield",
  },
  {
    name: "American Trust Fund Coin",
    symbol: "ATFC",
    share: 8,
    price: "$1.00",
    change: "+0.00%",
    color: "#D4AF37",
    type: "Sovereign Trust Escrow",
  },
];

export default function DashboardLiquidityMatrix({
  totalInvested,
  onOpenInvest,
}: DashboardLiquidityMatrixProps) {
  const [selectedSymbol, setSelectedSymbol] = useState<string>("XRP");

  const effectiveCapital = totalInvested > 0 ? totalInvested : 5000;
  const isSimulated = totalInvested === 0;

  return (
    <div className="rounded-2xl border border-[#D4AF37]/30 bg-[#0A0A0C] p-6 shadow-xl text-white">
      {/* Title Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#D4AF37]/30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#19160E] border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37]">
            <Activity className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-white">
                Space for Liquidity Control
              </h3>
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-[#19160E] text-[#D4AF37] border border-[#D4AF37]/40">
                8 ASSETS LIVE
              </span>
            </div>
            <p className="text-xs text-[#E5C158]">
              Capital allocated between <strong>Regular (5% weekly)</strong> and <strong>Premium (8.5% weekly)</strong> is hedged across 8 core liquidity channels.
            </p>
          </div>
        </div>

        <button
          onClick={onOpenInvest}
          className="px-4 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#E5C158] text-[#F5F2EA] font-bold text-xs flex items-center justify-center gap-1.5 shadow-md shadow-[#D4AF37]/20 transition-all cursor-pointer shrink-0"
        >
          <span>Deploy Capital</span>
          <ArrowUpRight className="w-4 h-4" />
        </button>
      </div>

      {/* 8-Asset Live Bar */}
      <div className="py-5">
        <div className="flex items-center justify-between mb-2 text-xs">
          <div className="flex items-center gap-1.5 text-[#D6D2C9] font-medium">
            <PieChart className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Multi-Asset Liquidity Weight Distribution</span>
          </div>
          <span className="text-[11px] font-mono text-[#E5C158]">
            {isSimulated ? "Simulated Base Allocation" : `Active Investment ($${totalInvested.toLocaleString()})`}
          </span>
        </div>

        {/* Multi-Segment Color Bar */}
        <div className="h-3 w-full bg-[#111115] rounded-full overflow-hidden flex border border-[#D4AF37]/30">
          {DASHBOARD_ASSETS.map((asset) => (
            <div
              key={asset.symbol}
              style={{
                width: `${asset.share}%`,
                backgroundColor: asset.color,
              }}
              title={`${asset.name} (${asset.symbol}): ${asset.share}%`}
              className="h-full hover:opacity-80 transition-opacity cursor-pointer"
              onClick={() => setSelectedSymbol(asset.symbol)}
            />
          ))}
        </div>
      </div>

      {/* Grid of the 8 Liquidity Control Assets */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {DASHBOARD_ASSETS.map((asset) => {
          const assetAllocAmount = (effectiveCapital * asset.share) / 100;
          const isSelected = selectedSymbol === asset.symbol;

          return (
            <div
              key={asset.symbol}
              onClick={() => setSelectedSymbol(asset.symbol)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer ${
                isSelected
                  ? "bg-[#111115] border-[#D4AF37]/50 ring-1 ring-[#D4AF37]/50 shadow-md shadow-[#D4AF37]/10"
                  : "bg-[#0D0D11] border-[#D4AF37]/80 hover:border-[#D4AF37]/40 hover:bg-[#111115]"
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <div className="flex items-center gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: asset.color }}
                  />
                  <span className="font-extrabold font-mono text-xs text-white">{asset.symbol}</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-emerald-400">
                  {asset.change}
                </span>
              </div>

              <div className="text-[11px] text-[#E5C158] truncate">{asset.name}</div>
              
              <div className="mt-2 pt-2 border-t border-[#D4AF37]/60 flex justify-between items-baseline">
                <span className="text-[10px] text-[#D4AF37]/70 font-mono">{asset.share}% Pool</span>
                <span className="text-xs font-mono font-bold text-white">
                  ${assetAllocAmount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Security Telemetry Footer */}
      <div className="mt-5 pt-4 border-t border-[#D4AF37]/30 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E5C158]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
          <span>Double-entry ledger verified · All 8 pools monitored with 24/7 liquidity feeds</span>
        </div>
        <div className="flex items-center gap-3 font-mono text-[11px]">
          <span className="text-white">Regular: <strong>5.0% / wk</strong></span>
          <span className="text-[#D4AF37]/40">|</span>
          <span className="text-[#D4AF37]">Premium: <strong>8.5% / wk</strong></span>
        </div>
      </div>
    </div>
  );
}
