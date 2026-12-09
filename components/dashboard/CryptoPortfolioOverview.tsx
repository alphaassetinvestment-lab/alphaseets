"use client";

import React from "react";
import { ArrowDownRight, ArrowUpRight, History } from "lucide-react";
import { CryptoCoinIcon } from "@/components/crypto/CryptoIcons";
import { CryptoAssetItem } from "./CryptoAssetCards";

export interface CryptoPortfolioOverviewProps {
  totalUsdValue: number;
  totalWithdrawnUsd: number;
  depositWalletBalance?: number;
  interestWalletBalance?: number;
  cryptoTotalUsd?: number;
  topAssetSymbol?: string;
  topAssetAmount?: number;
  activeCurrenciesCount: number;
  assets?: CryptoAssetItem[];
  onOpenDeposit: (symbol?: string) => void;
  onOpenWithdraw: (symbol?: string) => void;
  onOpenFund?: (symbol?: string) => void;
  onViewHistory: () => void;
}

export default function CryptoPortfolioOverview({
  totalUsdValue = 0,
  totalWithdrawnUsd = 0,
  assets = [],
  onOpenDeposit,
  onOpenWithdraw,
  onViewHistory,
}: CryptoPortfolioOverviewProps) {
  const fmt = (n: number) =>
    n.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const fmtCrypto = (val: number, decimals: number = 4) => {
    if (!val || val === 0) return "0.00";
    if (val < 0.0001) return val.toFixed(6);
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: decimals });
  };

  const holdingCoins = assets.filter((a) => (a.balance || 0) > 0);
  const displayCoins =
    holdingCoins.length > 0
      ? holdingCoins
      : assets.filter((a) => a.symbol === "ATFC").length > 0
      ? assets.filter((a) => a.symbol === "ATFC")
      : assets.slice(0, 1);

  return (
    <div className="rounded-2xl bg-[#111113] border border-[#202024] p-6 sm:p-8 space-y-8">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#68676E]">Total Portfolio Balance</p>
          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-[#F4F3EF]">
              ${fmt(totalUsdValue)}
            </h2>
            {totalWithdrawnUsd > 0 && (
              <span className="text-xs text-[#68676E] font-mono">
                · Paid out ${fmt(totalWithdrawnUsd)}
              </span>
            )}
          </div>
          <p className="text-xs text-[#9F9EA4]">
            {holdingCoins.length > 0
              ? `Allocated across ${holdingCoins.length} active asset${holdingCoins.length > 1 ? "s" : ""}`
              : "Deposit into ATFC or any supported asset to begin."}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onOpenDeposit()}
            className="h-10 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowDownRight className="w-4 h-4" />
            <span>Deposit</span>
          </button>

          <button
            onClick={() => onOpenWithdraw()}
            className="h-10 px-5 rounded-lg border border-[#26262B] hover:bg-[#18181B] text-[#F4F3EF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-[#D4AF37]" />
            <span>Withdraw</span>
          </button>

          <button
            onClick={onViewHistory}
            className="h-10 px-3.5 rounded-lg border border-[#202024] hover:bg-[#18181B] text-[#9F9EA4] hover:text-[#F4F3EF] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            title="View Ledger"
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">Ledger</span>
          </button>
        </div>
      </div>

      {/* Active Holdings Strip */}
      <div className="pt-6 border-t border-[#1E1E22] space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#68676E] font-medium">Primary Holdings</span>
          <span className="font-mono text-[#9F9EA4]">
            {holdingCoins.length > 0 ? `${holdingCoins.length} Active` : "Default Reserve"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {displayCoins.map((asset) => {
            const usdVal = asset.balance * (asset.priceUsd || 0);
            const share = totalUsdValue > 0 ? (usdVal / totalUsdValue) * 100 : 0;

            return (
              <div
                key={asset.symbol}
                className="p-4 rounded-xl bg-[#0C0C0E] border border-[#1E1E22] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-[#161619] border border-[#222226] flex items-center justify-center shrink-0">
                    <CryptoCoinIcon symbol={asset.symbol} className="w-6 h-6" size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#F4F3EF]">{asset.symbol}</div>
                    <div className="text-xs text-[#68676E] truncate">{asset.name}</div>
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono">
                  <div className="text-sm font-semibold text-[#F4F3EF]">
                    {fmtCrypto(asset.balance)}
                  </div>
                  <div className="text-xs text-[#D4AF37]">
                    ${fmt(usdVal)}
                    {share > 0 ? <span className="text-[#68676E] ml-1">({share.toFixed(0)}%)</span> : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
