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
      : assets.filter((a) => a.symbol === "USDT").length > 0
      ? assets.filter((a) => a.symbol === "USDT")
      : assets.slice(0, 1);

  return (
    <div className="rounded-2xl bg-white border border-[#E5E5E0] p-6 sm:p-8 space-y-8 shadow-[0_1px_3px_rgba(14,14,16,0.04)]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#7A7A82]">
              Total Portfolio Balance
            </span>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#8F6F12] bg-[#FBF7E9] border border-[#EEDCA3] px-2 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
              Live
            </span>
          </div>

          <div className="flex flex-wrap items-baseline gap-3">
            <h2 className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-[#0E0E10]">
              ${fmt(totalUsdValue)}
            </h2>
            {totalWithdrawnUsd > 0 && (
              <span className="text-xs text-[#7A7A82] font-mono">
                · Paid out ${fmt(totalWithdrawnUsd)}
              </span>
            )}
          </div>

          <p className="text-xs text-[#4A4A52]">
            {holdingCoins.length > 0
              ? `Allocated across ${holdingCoins.length} active asset${holdingCoins.length > 1 ? "s" : ""}`
              : "Deposit into USDT or any supported asset to begin."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full lg:w-auto">
          <button
            onClick={() => onOpenDeposit()}
            className="flex-1 sm:flex-initial h-10 px-5 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowDownRight className="w-4 h-4 text-[#C9A227]" />
            <span>Deposit</span>
          </button>

          <button
            onClick={() => onOpenWithdraw()}
            className="flex-1 sm:flex-initial h-10 px-5 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-[#0E0E10] text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowUpRight className="w-4 h-4 text-[#C9A227]" />
            <span>Withdraw</span>
          </button>

          <button
            onClick={onViewHistory}
            className="h-10 px-3.5 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-[#4A4A52] hover:text-[#0E0E10] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            title="View Ledger"
          >
            <History className="w-4 h-4" />
            <span className="hidden sm:inline">Ledger</span>
          </button>
        </div>
      </div>

      {/* Primary Holdings Strip */}
      <div className="pt-6 border-t border-[#EFEFEB] space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#7A7A82] font-medium">Primary Holdings</span>
          <span className="font-mono text-[#8F6F12] font-medium">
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
                className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-white border border-[#E5E5E0] flex items-center justify-center shrink-0">
                    <CryptoCoinIcon symbol={asset.symbol} className="w-6 h-6" size={24} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#0E0E10]">{asset.symbol}</div>
                    <div className="text-xs text-[#7A7A82] truncate">{asset.name}</div>
                  </div>
                </div>

                <div className="text-right shrink-0 font-mono">
                  <div className="text-sm font-semibold text-[#0E0E10]">
                    {fmtCrypto(asset.balance)}
                  </div>
                  <div className="text-xs text-[#8F6F12] font-medium">
                    ${fmt(usdVal)}
                    {share > 0 ? <span className="text-[#7A7A82] ml-1">({share.toFixed(0)}%)</span> : null}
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
