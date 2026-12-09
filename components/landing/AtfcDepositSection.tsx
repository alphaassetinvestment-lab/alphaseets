"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, ArrowUpRight } from "lucide-react";
import { CryptoCoinIcon } from "@/components/crypto/CryptoIcons";

export default function AtfcDepositSection() {
  const [copied, setCopied] = useState(false);
  const atfcAddress = "0x892aF75dE163B8d6263B2dD6C9eA75d5032F5e71";

  const handleCopy = () => {
    navigator.clipboard.writeText(atfcAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="atfc-deposit" className="py-24 sm:py-28 border-b border-[#1A1A1E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="rounded-2xl bg-[#111113] border border-[#202024] p-8 sm:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-[#18181B] border border-[#26262B] flex items-center justify-center shrink-0">
                  <CryptoCoinIcon symbol="ATFC" className="w-7 h-7" />
                </div>
                <div>
                  <p className="hm-section-label">Native Reserve · 1:1 USD Peg</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#F4F3EF] tracking-tight mt-0.5">
                    American Trust Fund (ATFC)
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#9F9EA4] leading-relaxed max-w-xl">
                Zero-fee settlement currency pegged 1:1 to USD for instant plan funding, non-custodial escrow storage, and on-demand redemption to USDT, BTC, or XRP.
              </p>

              <div className="grid grid-cols-3 gap-6 pt-2 max-w-md">
                <div>
                  <p className="text-lg font-bold font-mono text-[#F4F3EF]">$1.00</p>
                  <p className="text-xs text-[#68676E]">USD Peg</p>
                </div>
                <div>
                  <p className="text-lg font-bold font-mono text-[#D4AF37]">0.00%</p>
                  <p className="text-xs text-[#68676E]">Settlement Fee</p>
                </div>
                <div>
                  <p className="text-lg font-bold font-mono text-[#F4F3EF]">Instant</p>
                  <p className="text-xs text-[#68676E]">On-Chain Sync</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-xl bg-[#09090B] border border-[#202024] space-y-2.5">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#68676E] block">
                  ATFC Escrow Contract
                </span>
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-[#F4F3EF] break-all select-all">
                    {atfcAddress}
                  </span>
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-lg bg-[#18181B] hover:bg-[#222226] border border-[#26262B] text-[#D4AF37] transition-colors shrink-0 cursor-pointer"
                    title="Copy Contract Address"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                {copied && (
                  <p className="text-[11px] text-[#D4AF37] font-mono">Copied to clipboard</p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard"
                  className="flex-1 h-11 px-5 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors no-underline"
                >
                  <span>Deposit ATFC</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
                <Link
                  href="/plans"
                  className="h-11 px-5 rounded-lg border border-[#26262B] hover:bg-[#18181B] text-[#F4F3EF] text-xs font-medium flex items-center justify-center transition-colors no-underline"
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
