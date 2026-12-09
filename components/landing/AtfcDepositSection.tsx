"use client";

import { useState } from "react";
import Link from "next/link";
import { Copy, Check, ShieldCheck, ArrowRight, Wallet, Lock } from "lucide-react";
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
    <section id="atfc-deposit" className="py-24 border-t border-[#25252E] bg-[#0D0D11] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <p className="hm-section-label mb-4">
            <span>Native Currency · 1:1 USD Sovereign Peg</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
            American Trust Fund{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">(ATFC) Reserve</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            Deposit directly into our native reserve asset. Pegged 1:1 with USD, ATFC enables zero-fee liquidity, seamless plan funding, and non-custodial smart escrow storage.
          </p>
        </div>

        {/* Institutional Vault Frame */}
        <div className="bg-[#111115] border border-[#D4AF37]/30 rounded-[18px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.65)]">
          
          {/* Titlebar */}
          <div className="bg-[#16161C] border-b border-[#25252E] px-5 py-3 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="text-[11px] font-mono text-[#A8A49B]">escrow.atfc-trust.eth</span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#F2D06B]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              On-Chain Verified
            </span>
          </div>

          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-[14px] bg-[#D4AF37]/10 border border-[#D4AF37]/30 flex items-center justify-center shrink-0">
                    <CryptoCoinIcon symbol="ATFC" className="w-9 h-9" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2.5">
                      <h3 className="text-2xl font-bold text-[#F5F2EA]">American Trust Fund</h3>
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#D4AF37]/15 text-[#F2D06B] border border-[#D4AF37]/35">
                        ATFC
                      </span>
                    </div>
                    <div className="text-xs text-[#A8A49B] mt-0.5 font-medium">
                      Network: <span className="font-mono text-[#F5F2EA]">Sovereign Trust Escrow · Non-Custodial</span>
                    </div>
                  </div>
                </div>

                {/* Price & Peg Highlights */}
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3.5 rounded-[12px] bg-[#0D0D11] border border-[#25252E]">
                    <div className="text-[10px] uppercase font-bold text-[#A8A49B]">Asset Peg</div>
                    <div className="text-lg font-mono font-bold text-[#F5F2EA] mt-0.5">$1.00 USD</div>
                    <div className="text-[10px] text-[#D4AF37] font-semibold">1:1 Backed</div>
                  </div>

                  <div className="p-3.5 rounded-[12px] bg-[#0D0D11] border border-[#25252E]">
                    <div className="text-[10px] uppercase font-bold text-[#A8A49B]">Settlement Fee</div>
                    <div className="text-lg font-mono font-bold text-[#F5F2EA] mt-0.5">0.00%</div>
                    <div className="text-[10px] text-[#D4AF37] font-semibold">Zero Gas Fee</div>
                  </div>

                  <div className="p-3.5 rounded-[12px] bg-[#0D0D11] border border-[#25252E]">
                    <div className="text-[10px] uppercase font-bold text-[#A8A49B]">Execution</div>
                    <div className="text-lg font-mono font-bold text-[#F5F2EA] mt-0.5">Instant</div>
                    <div className="text-[10px] text-[#D4AF37] font-semibold">Sub-Second Sync</div>
                  </div>
                </div>

                {/* Security Checklist */}
                <div className="space-y-2.5">
                  {[
                    "Direct smart contract funding without third-party delay",
                    "Automated 1-click deployment into Plan A (5.0%) and Plan B (8.5%)",
                    "Guaranteed 100% redemption back to USDT, BTC, or XRP on demand",
                    "Non-custodial smart escrow with revocable session permissions",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-xs text-[#D6D2C9]">
                      <div className="w-4 h-4 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/30 text-[#F2D06B] flex items-center justify-center shrink-0">
                        <Check className="w-2.5 h-2.5" />
                      </div>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Buttons */}
                <div className="pt-2 flex flex-wrap gap-3">
                  <Link
                    href="/dashboard"
                    className="px-6 py-3 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-[0_6px_22px_rgba(212,175,55,0.25)] no-underline"
                  >
                    <Wallet className="w-4 h-4" />
                    <span>Launch Custody &amp; Deposit ATFC</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/plans"
                    className="px-5 py-3 rounded-[10px] bg-[#16161C] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 text-[#F5F2EA] text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer no-underline"
                  >
                    <span>View Plan Returns</span>
                  </Link>
                </div>

              </div>

              {/* Right Column: Address Verification Box */}
              <div className="lg:col-span-5 bg-[#0D0D11] border border-[#D4AF37]/25 rounded-[14px] p-6 space-y-4">
                
                <div className="flex items-center justify-between border-b border-[#25252E] pb-3">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#D4AF37]" />
                    <span className="text-xs font-mono font-bold text-[#F5F2EA] uppercase tracking-wider">
                      Official Escrow Vault
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-semibold text-emerald-400">
                    Active
                  </span>
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase font-bold text-[#A8A49B] mb-1.5">
                    ATFC Smart Contract Address
                  </label>
                  <div className="bg-[#141419] border border-[#25252E] rounded-[10px] p-3 font-mono text-xs text-[#F5F2EA] break-all flex items-center justify-between gap-2">
                    <span className="select-all font-semibold">{atfcAddress}</span>
                    <button
                      onClick={handleCopy}
                      className="p-2 rounded-[8px] bg-[#D4AF37] hover:bg-[#F2D06B] text-[#0A0A0C] transition-colors shrink-0 cursor-pointer"
                      title="Copy Address"
                    >
                      {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                  {copied && (
                    <p className="text-[11px] text-[#F2D06B] font-mono mt-1.5 font-bold">✓ Contract address copied to clipboard!</p>
                  )}
                </div>

                <div className="p-3.5 rounded-[10px] bg-[#141419] border border-[#25252E] text-xs text-[#A8A49B] space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-[#F5F2EA]">
                    <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>Double-Entry Escrow Verification</span>
                  </div>
                  <p className="text-[11px] text-[#A8A49B] leading-relaxed">
                    Incoming ATFC deposits are automatically credited to your investor dashboard balance within seconds of on-chain confirmation.
                  </p>
                </div>

              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
