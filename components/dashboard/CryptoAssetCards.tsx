"use client";

import React, { useMemo } from "react";
import { ArrowDownRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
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

  const fmtUsd = (val: number) => {
    return val.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  };

  // Keep ATFC first, then active balances, then standard crypto
  const sortedAssets = useMemo(() => {
    return [...assets].sort((a, b) => {
      if (a.symbol === "ATFC") return -1;
      if (b.symbol === "ATFC") return 1;
      const valA = a.balance * (a.priceUsd || 0);
      const valB = b.balance * (b.priceUsd || 0);
      return valB - valA;
    });
  }, [assets]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-[#F5F2EA] tracking-tight">
            Your Crypto Accounts
          </h3>
          <p className="text-xs text-[#A8A49B] mt-0.5">
            Direct on-chain custody vaults with real-time exchange rates
          </p>
        </div>
      </div>

      {/* Card Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-6 gap-4">
        {sortedAssets.map((asset) => {
          const hasBalance = (asset.balance || 0) > 0;
          const usdValue = asset.balance * (asset.priceUsd || 0);
          const isPositive = asset.change24h >= 0;

          return (
            <div
              key={asset.symbol}
              className={`bg-[#111115] border rounded-[10px] p-4 sm:p-5 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col justify-between relative overflow-hidden group ${
                hasBalance ? "border-[#D4AF37]/60 bg-[#0A0A0C]" : "border-[#25252E]"
              }`}
            >
              <div>
                {/* Header: Official Logo, Names, Tag, 24h change */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-[8px] bg-[#0A0A0C] p-1.5 border border-[#25252E] flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
                      <CryptoCoinIcon symbol={asset.symbol} className="w-7 h-7" size={28} />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-bold text-[#F5F2EA] tracking-tight">
                          {asset.symbol}
                        </span>
                        {asset.requiresTag && (
                          <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-100 text-amber-900 tracking-wide">
                            Tag Req
                          </span>
                        )}
                      </div>
                      <span className="text-xs text-[#6F6C65] font-medium block truncate max-w-[110px]">
                        {asset.name}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] sm:text-[11px] font-bold px-2 py-0.5 rounded-[5px] flex-shrink-0 font-mono ${
                      isPositive
                        ? "bg-[#D4AF37]/15 text-[#F2D06B] border border-[#F2D06B]"
                        : "bg-rose-500/10 text-rose-400 border border-rose-500/25"
                    }`}
                  >
                    {isPositive ? "+" : ""}
                    {asset.change24h.toFixed(1)}%
                  </span>
                </div>

                {/* Balance Display Card */}
                <div
                  className={`mb-3 p-3 rounded-[8px] border ${
                    hasBalance
                      ? "bg-[#D4AF37]/15/30 border-[#F2D06B]"
                      : "bg-[#0A0A0C] border-[#25252E]"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#6F6C65]">
                      {asset.symbol} Balance
                    </span>
                    {hasBalance && (
                      <span className="inline-flex items-center gap-1 text-[9px] font-bold uppercase text-[#F2D06B] bg-[#D4AF37]/15 px-1.5 py-0.2 rounded">
                        <CheckCircle2 className="w-2.5 h-2.5" />
                        Active
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline justify-between gap-1">
                    <p className="text-lg sm:text-xl font-bold text-[#F5F2EA] font-mono tracking-tight truncate">
                      {fmtCrypto(asset.balance)}
                    </p>
                    <span className="text-xs font-semibold text-[#6F6C65] font-mono flex-shrink-0">
                      {asset.symbol}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#A8A49B] font-mono mt-0.5">
                    ≈ ${fmtUsd(usdValue)}{" "}
                    <span className="text-[10px] font-normal text-[#6F6C65]">USD</span>
                  </p>
                </div>

                {/* Live Market Price & Network */}
                <div className="space-y-1 text-[11px] text-[#A8A49B] mb-3 px-0.5 font-medium">
                  <div className="flex items-center justify-between">
                    <span className="text-[#6F6C65]">Rate:</span>
                    <span className="font-mono font-bold text-[#F5F2EA]">
                      1 {asset.symbol} = ${fmtUsd(asset.priceUsd)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#6F6C65]">Network:</span>
                    <span className="text-[#F5F2EA] font-semibold truncate max-w-[130px]">{asset.network}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Direct Deposit & Withdraw */}
              <div className="pt-2.5 border-t border-[#25252E] grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => onDeposit(asset.symbol)}
                  className="py-2 px-2.5 rounded-[7px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-[11px] font-bold flex items-center justify-center gap-1 transition-all cursor-pointer shadow-2xs"
                >
                  <ArrowDownRight className="w-3.5 h-3.5 text-[#F2D06B]" />
                  <span>Deposit</span>
                </button>

                <button
                  type="button"
                  onClick={() => onWithdraw(asset.symbol)}
                  className="py-2 px-2.5 rounded-[7px] bg-[#0A0A0C] hover:bg-[#1C1C24] border border-[#25252E] text-[#F5F2EA] text-[11px] font-semibold flex items-center justify-center gap-1 transition-all cursor-pointer"
                >
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A8A49B]" />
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
