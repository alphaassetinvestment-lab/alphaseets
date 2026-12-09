"use client";

import React from "react";
import { Wallet, TrendingUp, Zap, RefreshCw, ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";

interface OverviewCardsProps {
  depositBalance?: number;
  interestBalance?: number;
  totalInvested?: number;
  totalWithdrawn?: number;
  onOpenDeposit?: () => void;
  onOpenWithdraw?: () => void;
  onOpenInvest?: () => void;
}

export default function OverviewCards({
  depositBalance = 0,
  interestBalance = 0,
  totalInvested = 0,
  totalWithdrawn = 0,
  onOpenDeposit,
  onOpenWithdraw,
  onOpenInvest,
}: OverviewCardsProps) {
  const fmt = (n: number) =>
    n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {/* Deposit Wallet */}
      <div className="rounded-2xl bg-white border border-[#E5E5E0] p-5 flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[#7A7A82] font-medium mb-1">Deposit Wallet</p>
            <p className="text-2xl font-bold font-mono text-[#0E0E10]">${fmt(depositBalance)}</p>
          </div>
          <Wallet className="w-4 h-4 text-[#C9A227]" />
        </div>
        <button
          onClick={onOpenDeposit}
          className="h-9 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowDownRight className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>Deposit Funds</span>
        </button>
      </div>

      {/* Interest Wallet */}
      <div className="rounded-2xl bg-white border border-[#E5E5E0] p-5 flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[#7A7A82] font-medium mb-1">Interest Earnings</p>
            <p className="text-2xl font-bold font-mono text-emerald-700">${fmt(interestBalance)}</p>
          </div>
          <TrendingUp className="w-4 h-4 text-emerald-700" />
        </div>
        <button
          onClick={onOpenWithdraw}
          className="h-9 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-[#0E0E10] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>Request Payout</span>
        </button>
      </div>

      {/* Active Capital */}
      <div className="rounded-2xl bg-white border border-[#E5E5E0] p-5 flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[#7A7A82] font-medium mb-1">Active Capital</p>
            <p className="text-2xl font-bold font-mono text-[#0E0E10]">${fmt(totalInvested)}</p>
          </div>
          <Zap className="w-4 h-4 text-[#C9A227]" />
        </div>
        <button
          onClick={onOpenInvest}
          className="h-9 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-[#0E0E10] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 text-[#C9A227]" />
          <span>Invest In Plan</span>
        </button>
      </div>

      {/* Total Payouts */}
      <div className="rounded-2xl bg-white border border-[#E5E5E0] p-5 flex flex-col justify-between gap-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs text-[#7A7A82] font-medium mb-1">Total Payouts</p>
            <p className="text-2xl font-bold font-mono text-[#0E0E10]">${fmt(totalWithdrawn)}</p>
          </div>
          <RefreshCw className="w-4 h-4 text-[#7A7A82]" />
        </div>
        <div className="h-9 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] text-[#4A4A52] text-[11px] font-mono flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
          <span>Audited Ledger</span>
        </div>
      </div>
    </div>
  );
}
