"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import { CryptoCoinIcon } from "@/components/crypto/CryptoIcons";

export default function AtfcDepositSection() {
  const [copied, setCopied] = useState(false);
  const treasuryAddress = "T9yD14Nj9j7x8kL2m1n0PqRsTuVwXyZ3aB";

  const handleCopy = () => {
    navigator.clipboard.writeText(treasuryAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="atfc-deposit" className="py-24 sm:py-28 bg-white text-[#0B0B0D] border-b border-[#EAE8E1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl bg-[#FAF9F6] border border-[#E7E5DF] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-white border border-[#E7E5DF] flex items-center justify-center shrink-0">
                  <CryptoCoinIcon symbol="USDT" className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94741C]">
                    Treasury Settlement · 1:1 USD Peg
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#0B0B0D] tracking-tight mt-0.5">
                    USDT Sovereign Reserve Rail
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#52525B] leading-relaxed max-w-xl">
                Fund your vault directly in Tether USD (TRC-20) or major digital assets including BTC, ETH, SOL, and XRP—with zero platform deposit fees and instant ledger settlement.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-2 max-w-md">
                <div>
                  <p className="text-lg font-bold font-mono text-[#0B0B0D]">$1.00</p>
                  <p className="text-xs text-[#71717A]">USD Peg</p>
                </div>
                <div>
                  <p className="text-lg font-bold font-mono text-[#94741C]">0.00%</p>
                  <p className="text-xs text-[#71717A]">Platform Fee</p>
                </div>
                <div>
                  <p className="text-lg font-bold font-mono text-[#0B0B0D]">Instant</p>
                  <p className="text-xs text-[#71717A]">On-Chain Sync</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-white border border-[#E7E5DF] space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A] block">
                  USDT (TRC-20) Treasury Vault
                </span>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#0B0B0D] font-medium break-all select-all">
                    {treasuryAddress}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-[#09090B] hover:bg-[#1C1C20] text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
                    title="Copy Treasury Address"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-[11px] text-[#94741C] font-mono font-semibold">Copied to clipboard</p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="flex-1 h-11 px-5 rounded-lg bg-[#09090B] hover:bg-[#1C1C20] text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors no-underline"
                >
                  <span>Fund Vault</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
                </Link>
                <Link
                  href="/plans"
                  className="h-11 px-5 rounded-lg bg-white border border-[#D4D4D8] hover:border-[#09090B] text-[#0B0B0D] text-xs font-semibold flex items-center justify-center transition-colors no-underline"
                >
                  View Plans
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
