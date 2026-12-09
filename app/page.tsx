"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import TradingViewTicker from "@/components/landing/TradingViewTicker";
import ServicesSection from "@/components/landing/ServicesSection";
import AiCryptoManagementSection from "@/components/landing/AiCryptoManagementSection";
import AtfcDepositSection from "@/components/landing/AtfcDepositSection";
import ReferralSection from "@/components/landing/ReferralSection";
import TotalCapitalSection from "@/components/landing/TotalCapitalSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import SecurityAuditModal from "@/components/landing/SecurityAuditModal";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck, Star, FileCheck, Landmark, Cpu, Shield, Lock } from "lucide-react";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [cms, setCms] = useState({
    hero_badge: "Private AI Wealth Protocol",
    hero_title: "Institutional capital,",
    hero_title_highlight: "engineered in gold.",
    hero_subtitle: "AlphaAssets delivers autonomous capital protection, collateralized credit facilities, and disciplined compounding yield—settled on non-custodial smart contracts with sub-cent execution.",
    hero_primary_cta: "Launch Private Vault",
    hero_secondary_cta: "Read Security Audit",
  });

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase.from("system_settings").select("*").single();
      if (data?.meta) {
        setCms((prev) => ({
          ...prev,
          ...data.meta,
        }));
      }
    })();
  }, []);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F5F2EA] flex flex-col font-sans selection:bg-[#D4AF37] selection:text-[#0A0A0C]">
      <Navbar />

      <main className="flex-1">

        {/* ── 1. Luxury Obsidian & Gold Hero Section ── */}
        <section className="relative pt-14 pb-20 sm:pt-20 sm:pb-24 border-b border-[#25252E] overflow-hidden hm-hero-bg">
          {/* Ambient Gold Radial Highlights */}
          <div className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#D4AF37]/10 blur-[120px]" />
          <div className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-[#D4AF37]/5 blur-[110px]" />

          <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-12 lg:gap-14 items-center">

              {/* LEFT COLUMN: Editorial Narrative & CTAs */}
              <div className="space-y-7">
                
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#141419] border border-[#D4AF37]/30 text-[11px] font-bold tracking-[0.14em] uppercase text-[#F2D06B]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                  <span>{cms.hero_badge} · Non-Custodial</span>
                </div>

                <h1 className="text-[clamp(42px,5vw,68px)] font-bold tracking-[-0.035em] leading-[1.04] text-[#F5F2EA]">
                  {cms.hero_title}
                  <br />
                  <span className="font-serif italic font-semibold hm-gradient-text">
                    {cms.hero_title_highlight}
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-[#A8A49B] max-w-xl leading-[1.65] font-normal">
                  {cms.hero_subtitle}
                </p>

                {/* Three Core Pillars */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#F5F2EA] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/40 p-3 rounded-[10px] transition-colors">
                    <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] shrink-0">
                      <Landmark className="w-3.5 h-3.5" />
                    </span>
                    <span>Collateral Loans</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#F5F2EA] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/40 p-3 rounded-[10px] transition-colors">
                    <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] shrink-0">
                      <Cpu className="w-3.5 h-3.5" />
                    </span>
                    <span>AI Management</span>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs font-semibold text-[#F5F2EA] bg-[#111115] border border-[#25252E] hover:border-[#D4AF37]/40 p-3 rounded-[10px] transition-colors">
                    <span className="w-7 h-7 rounded-lg bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center text-[#D4AF37] shrink-0">
                      <Shield className="w-3.5 h-3.5" />
                    </span>
                    <span>Crash Shield</span>
                  </div>
                </div>

                {/* Action CTA Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/dashboard"
                    className="min-h-[50px] px-7 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(212,175,55,0.28)] cursor-pointer active:scale-95 no-underline"
                  >
                    <span>{cms.hero_primary_cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => setIsAuditModalOpen(true)}
                    className="min-h-[50px] px-6 rounded-[10px] bg-[#141419] border border-[#D4AF37]/30 hover:border-[#D4AF37]/60 hover:bg-[#1B1B22] text-[#F5F2EA] text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-95"
                  >
                    <FileCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span>{cms.hero_secondary_cta}</span>
                  </button>
                </div>

                {/* Social Proof Stack */}
                <div className="pt-5 border-t border-[#25252E] flex flex-wrap items-center gap-4">
                  <div className="flex -space-x-2.5 overflow-hidden">
                    {[
                      "/images/avatars/david.jpg",
                      "/images/avatars/sarah.jpg",
                      "/images/avatars/viktor.jpg",
                    ].map((src, idx) => (
                      <div key={idx} className="relative inline-block w-8 h-8 rounded-full ring-2 ring-[#0A0A0C] overflow-hidden bg-[#1C1C24] border border-[#D4AF37]/40">
                        <Image src={src} alt="Verified Vault Owner" fill sizes="32px" className="object-cover" />
                      </div>
                    ))}
                  </div>

                  <div className="text-xs text-[#A8A49B]">
                    <div className="flex items-center gap-1 text-[#D4AF37] font-bold">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                      <span className="text-[#F5F2EA] ml-1">4.9/5</span>
                    </div>
                    <div className="text-[11px] mt-0.5">
                      Securing capital for <strong className="text-[#F5F2EA]">124,500+ self-custodial vaults</strong> worldwide
                    </div>
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: Institutional Private Vault Terminal */}
              <div className="relative mt-6 lg:mt-0">
                <div className="absolute -inset-1 rounded-[20px] bg-gradient-to-br from-[#D4AF37]/30 via-transparent to-[#B89225]/20 blur-xl opacity-70 pointer-events-none" />
                <div className="relative bg-[#111115] border border-[#D4AF37]/30 rounded-[18px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.75)]">
                  
                  {/* Terminal Header */}
                  <div className="bg-[#16161C] border-b border-[#25252E] px-5 py-3.5 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span className="text-[11px] font-mono font-semibold text-[#A8A49B]">
                        PRIVATE VAULT · #4819
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold text-[#F2D06B] bg-[#D4AF37]/12 border border-[#D4AF37]/30 px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                      AI GUARD ACTIVE
                    </span>
                  </div>

                  {/* Terminal Body */}
                  <div className="p-6 space-y-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.12em] font-mono text-[#A8A49B]">
                          Escrowed Treasury Balance
                        </p>
                        <p className="text-3xl sm:text-4xl font-bold font-mono text-[#F5F2EA] mt-1 tracking-tight">
                          $124,500<span className="text-[#D4AF37]">.00</span>
                        </p>
                        <p className="text-[11px] font-mono text-[#6F6C65] mt-0.5">
                          100% Non-Custodial · USDT / ATFC Reserve
                        </p>
                      </div>
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                        +18.4% YTD
                      </span>
                    </div>

                    {/* Gold Hairline Divider */}
                    <div className="h-px bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-transparent" />

                    {/* Telemetry Modules */}
                    <ul className="space-y-2.5 text-xs">
                      <li className="flex items-center justify-between p-3 rounded-[10px] bg-[#0D0D11] border border-[#25252E] hover:border-[#D4AF37]/30 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-[#D4AF37]/15 text-[#F2D06B] flex items-center justify-center font-mono font-bold text-[11px]">
                            01
                          </span>
                          <span className="font-semibold text-[#F5F2EA]">Collateral Loan Facility</span>
                        </span>
                        <span className="font-mono font-bold text-[#F2D06B]">70% LTV Ready</span>
                      </li>

                      <li className="flex items-center justify-between p-3 rounded-[10px] bg-[#0D0D11] border border-[#25252E] hover:border-[#D4AF37]/30 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-[#D4AF37]/15 text-[#F2D06B] flex items-center justify-center font-mono font-bold text-[11px]">
                            02
                          </span>
                          <span className="font-semibold text-[#F5F2EA]">AI Crypto Management</span>
                        </span>
                        <span className="font-mono font-bold text-emerald-400">Sub-Sec Rebalance</span>
                      </li>

                      <li className="flex items-center justify-between p-3 rounded-[10px] bg-[#0D0D11] border border-[#25252E] hover:border-[#D4AF37]/30 transition-colors">
                        <span className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded-md bg-[#D4AF37]/15 text-[#F2D06B] flex items-center justify-center font-mono font-bold text-[11px]">
                            03
                          </span>
                          <span className="font-semibold text-[#F5F2EA]">Downside Crash Shield</span>
                        </span>
                        <span className="font-mono font-bold text-[#D4AF37]">0ms Dip Swap</span>
                      </li>
                    </ul>

                    <div className="flex items-center justify-between pt-2 text-[11px] font-mono text-[#6F6C65]">
                      <span className="flex items-center gap-1.5 text-[#A8A49B]">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                        CertiK &amp; ERC-4337 Verified
                      </span>
                      <span className="text-[#D4AF37]">24/7 Live</span>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── Trust Rails Bar ── */}
        <div className="bg-[#0D0D11] border-b border-[#25252E]">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-[#A8A49B]">
            <span className="text-[#D4AF37] font-bold tracking-[0.14em] uppercase">
              THREE SERVICES · ONE SOVEREIGN PROTOCOL
            </span>
            <span>AI Sub-Second Telemetry</span>
            <span>Collateralized Credit Lending</span>
            <span>Autonomous Portfolio Rebalancing</span>
            <span>100% Non-Custodial Escrow</span>
          </div>
        </div>

        {/* ── 2. Three Services ── */}
        <ServicesSection />

        {/* ── 3. TradingView Widget Ticker Tape ── */}
        <TradingViewTicker />

        {/* ── 4. AI Cryptocurrency Management System ── */}
        <AiCryptoManagementSection />

        {/* ── 5. ATF Deposit ── */}
        <AtfcDepositSection />

        {/* ── 6. Affiliate / Referral Program ── */}
        <ReferralSection />

        {/* ── 7. Total Investment Capital ── */}
        <TotalCapitalSection />

        {/* ── 8. Testimonials ── */}
        <TestimonialsSection />

      </main>

      {/* ── 9. Footer ── */}
      <Footer />

      {/* Security Audit Modal */}
      <SecurityAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />
    </div>
  );
}
