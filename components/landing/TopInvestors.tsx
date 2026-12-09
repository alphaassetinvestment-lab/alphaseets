"use client";

import { useState } from "react";
import { Trophy, ArrowDownRight, ArrowUpRight, ShieldCheck } from "lucide-react";

const TOP_INVESTORS = [
  { rank: "1st", name: "Alexander Wright", amount: "$486,000.00", badge: "VIP Platinum", flag: "🇺🇸" },
  { rank: "2nd", name: "Sophia Chen",       amount: "$400,000.00", badge: "Gold Executive", flag: "🇸🇬" },
  { rank: "3rd", name: "Marcus Vance",      amount: "$287,000.00", badge: "Gold Executive", flag: "🇬🇧" },
  { rank: "4th", name: "Elena Rostova",     amount: "$250,000.00", badge: "Silver Growth",   flag: "🇩🇪" },
];

const RECENT_TRANSACTIONS = [
  { type: "deposit", user: "0x7f...3a9", amount: "$85,000.00", method: "USDT TRC20", flag: "🇺🇸", time: "2 mins ago" },
  { type: "withdrawal", user: "0x3b...9d1", amount: "$24,500.00", method: "Bitcoin BTC", flag: "🇬🇧", time: "5 mins ago" },
  { type: "deposit", user: "0x9e...1f4", amount: "$50,000.00", method: "Ethereum ETH", flag: "🇩🇪", time: "11 mins ago" },
  { type: "withdrawal", user: "0x5c...4a2", amount: "$18,200.00", method: "USDT TRC20", flag: "🇯🇵", time: "18 mins ago" },
];

export default function TopInvestors() {
  const [activeTab, setActiveTab] = useState<"leaderboard" | "live_feed">("leaderboard");

  return (
    <section className="py-24 border-b border-[#25252E] relative bg-[#111115]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-14">
          <div>
            <div className="hm-section-label mb-3">
              <span>Live Proof Of Activity</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#F5F2EA] tracking-tight">Leaderboard & Live Ledger Feed</h2>
          </div>

          {/* Tab Switcher */}
          <div className="flex items-center space-x-1 bg-[#1A1A22] p-1 rounded-xl border border-[#25252E]">
            <button
              onClick={() => setActiveTab("leaderboard")}
              className={`px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                activeTab === "leaderboard"
                  ? "bg-[#111115] text-[#F5F2EA] font-semibold shadow-xs border border-[#25252E]"
                  : "text-[#A8A49B] hover:text-[#F5F2EA] font-medium"
              }`}
            >
              Top Investors
            </button>
            <button
              onClick={() => setActiveTab("live_feed")}
              className={`px-3.5 py-1.5 rounded-lg text-xs transition-all cursor-pointer ${
                activeTab === "live_feed"
                  ? "bg-[#111115] text-[#F5F2EA] font-semibold shadow-xs border border-[#25252E]"
                  : "text-[#A8A49B] hover:text-[#F5F2EA] font-medium"
              }`}
            >
              Live Transactions
            </button>
          </div>
        </div>

        {/* Tab 1: Leaderboard */}
        {activeTab === "leaderboard" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOP_INVESTORS.map((inv, idx) => (
              <div key={idx} className="bg-[#0A0A0C] border border-[#25252E] rounded-2xl p-6 text-center flex flex-col items-center gap-4 shadow-xs hover:border-[#32323E] transition-all">
                <div className="w-11 h-11 rounded-xl bg-[#111115] border border-[#25252E] text-[#F5F2EA] flex items-center justify-center text-lg shadow-2xs">
                  <span>{inv.flag}</span>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F2EA]">{inv.name}</h3>
                  <div className="text-[11px] font-medium text-[#A8A49B] mt-0.5">{inv.badge}</div>
                </div>
                <div className="w-full bg-[#111115] p-3 rounded-xl border border-[#25252E]">
                  <div className="text-[10px] text-zinc-400 uppercase font-semibold">Total Capital Invested</div>
                  <div className="text-lg font-bold font-mono text-[#F5F2EA] mt-0.5">{inv.amount}</div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Tab 2: Live Activity Feed */
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#0A0A0C] border border-[#25252E] rounded-2xl p-6 sm:p-8 shadow-xs space-y-2.5">
              <div className="flex items-center justify-between border-b border-[#25252E] pb-3 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                <span>Investor Wallet</span>
                <span>Gateway Method</span>
                <span>Amount</span>
                <span>Timestamp</span>
              </div>

              {RECENT_TRANSACTIONS.map((tx, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-[#111115] border border-[#25252E] text-xs shadow-2xs font-normal">
                  <div className="flex items-center space-x-3">
                    <span className="text-base">{tx.flag}</span>
                    <span className="font-mono font-semibold text-[#F5F2EA]">{tx.user}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-semibold uppercase ${
                      tx.type === "deposit" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" : "bg-rose-500/10 text-rose-400 border border-rose-500/25"
                    }`}>
                      {tx.type}
                    </span>
                  </div>

                  <span className="font-mono font-medium text-[#A8A49B]">{tx.method}</span>
                  <span className={`font-mono font-bold ${tx.type === "deposit" ? "text-emerald-400" : "text-rose-400"}`}>
                    {tx.type === "deposit" ? "+" : "-"}{tx.amount}
                  </span>
                  <span className="text-zinc-400 text-[11px] font-mono">{tx.time}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
