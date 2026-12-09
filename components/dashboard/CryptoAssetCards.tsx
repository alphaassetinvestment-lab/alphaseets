"use client";

import React, { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { CryptoCoinIcon } from "@/components/crypto/CryptoIcons";

export interface CryptoAssetItem {
  symbol: string;
  name: string;
  network: string;
  balance: number;
  priceUsd: number;
  change24h: number;
  requiresTag?: boolean;
  walletAddress?: string;
  tagValue?: string;
}

interface CryptoAssetCardsProps {
  assets: CryptoAssetItem[];
  onDeposit: (symbol: string) => void;
  onWithdraw: (symbol: string) => void;
  onFund?: (symbol: string) => void;
}

export default function CryptoAssetCards({ assets, onDeposit, onWithdraw }: CryptoAssetCardsProps) {
  const fmtCrypto = (val: number, decimals: number = 4) => {
    if (!val || val === 0) return "0.00";
    if (val < 0.0001) return val.toFixed(6);
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: decimals });
  };

  const fmtUsd = (val: number) =>
    val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const sortedAssets = useMemo(() => {
    return [...assets].sort((a, b) => {
      if (a.symbol === "ATFC") return -1;
      if (b.symbol === "ATFC") return 1;
      return b.balance * (b.priceUsd || 0) - a.balance * (a.priceUsd || 0);
    });
  }, [assets]);

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-base font-semibold text-[#F4F3EF] tracking-tight">
          Custody Accounts
        </h3>
        <p className="text-xs text-[#68676E] mt-0.5">
          Direct on-chain balances with live market valuation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedAssets.map((asset) => {
          const hasBalance = (asset.balance || 0) > 0;
          const usdValue = asset.balance * (asset.priceUsd || 0);
          const isPositive = asset.change24h >= 0;

          return (
            <div
              key={asset.symbol}
              className={`rounded-2xl bg-[#111113] border p-5 flex flex-col justify-between gap-5 transition-colors ${
                hasBalance ? "border-[#D4AF37]/35" : "border-[#202024] hover:border-[#2E2E34]"
              }`}
            >
              <div className="space-y-4">
                {/* Top Row */}
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-[#18181B] border border-[#242429] flex items-center justify-center shrink-0">
                      <CryptoCoinIcon symbol={asset.symbol} className="w-6 h-6" size={24} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-semibold text-[#F4F3EF]">{asset.symbol}</span>
                        {asset.requiresTag && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#D4AF37]/10 text-[#D4AF37]">
                            Tag
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#68676E] block truncate">{asset.name}</span>
                    </div>
                  </div>

                  <span
                    className={`text-xs font-mono font-medium shrink-0 ${
                      isPositive ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {isPositive ? "+" : ""}
                    {asset.change24h.toFixed(1)}%
                  </span>
                </div>

                {/* Balance */}
                <div className="p-3.5 rounded-xl bg-[#0C0C0E] border border-[#1C1C20]">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-lg font-bold font-mono text-[#F4F3EF] truncate">
                      {fmtCrypto(asset.balance)}
                    </p>
                    <span className="text-xs font-mono text-[#68676E]">{asset.symbol}</span>
                  </div>
                  <div className="flex items-center justify-between mt-1 text-xs font-mono">
                    <span className="text-[#9F9EA4]">${fmtUsd(usdValue)}</span>
                    <span className="text-[#68676E]">@${fmtUsd(asset.priceUsd)}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onDeposit(asset.symbol)}
                  className="h-9 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-xs font-semibold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <ArrowDownRight className="w-3.5 h-3.5" />
                  <span>Deposit</span>
                </button>

                <button
                  type="button"
                  onClick={() => onWithdraw(asset.symbol)}
                  className="h-9 rounded-lg border border-[#242429] hover:bg-[#18181B] text-[#F4F3EF] text-xs font-medium inline-flex items-center justify-center gap-1 transition-colors cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#9F9EA4]" />
                  <span>Withdraw</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
