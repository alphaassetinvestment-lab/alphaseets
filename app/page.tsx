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
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [cms, setCms] = useState({
    hero_badge: "Private Digital Wealth & Escrow",
    hero_title: "Structured capital,",
    hero_title_highlight: "built for stability.",
    hero_subtitle:
      "Protect digital assets against volatility, access collateralized credit, and compound yield on non-custodial smart contract escrow.",
    hero_primary_cta: "Open Private Vault",
    hero_secondary_cta: "Security Audit",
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
    <div className="min-h-screen bg-white text-[#0B0B0D] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ── 1. High-Contrast Obsidian Hero with Crisp White Vault Card ── */}
        <section className="py-24 sm:py-32 bg-[#09090B] text-[#F4F3EF]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
              {/* Left Narrative */}
              <div className="lg:col-span-7 space-y-8">
                <p className="hm-section-label">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>{cms.hero_badge}</span>
                </p>

                <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.06] text-white">
                  {cms.hero_title}
                  <br />
                  <span className="text-[#D4AF37]">{cms.hero_title_highlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-[#A1A1AA] max-w-lg leading-relaxed font-normal">
                  {cms.hero_subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/dashboard"
                    className="h-12 px-7 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-sm font-semibold inline-flex items-center gap-2 transition-colors no-underline"
                  >
                    <span>{cms.hero_primary_cta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>

                  <button
                    onClick={() => setIsAuditModalOpen(true)}
                    className="h-12 px-6 rounded-lg border border-white/20 hover:border-white/40 hover:bg-white/5 text-white text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span>{cms.hero_secondary_cta}</span>
                  </button>
                </div>
              </div>

              {/* Right Crisp White Vault Snapshot */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-white text-[#0B0B0D] border border-white/10 p-8 shadow-2xl space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#71717A]">
                      Escrow Vault #4819
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#94741C] bg-[#FBF7EA] border border-[#ECD99D] px-2.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      Protected
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-[#71717A] mb-1.5">Total Escrowed Value</p>
                    <p className="text-4xl font-bold font-mono tracking-tight text-[#0B0B0D]">
                      $124,500<span className="text-[#A1A1AA]">.00</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#E4E4E7]">
                    <div>
                      <p className="text-[11px] text-[#71717A] mb-1">Credit Line</p>
                      <p className="text-sm font-semibold font-mono text-[#0B0B0D]">70% LTV</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#71717A] mb-1">Rebalancing</p>
                      <p className="text-sm font-semibold font-mono text-[#94741C]">Active</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#71717A] mb-1">Custody</p>
                      <p className="text-sm font-semibold font-mono text-[#0B0B0D]">Self</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Subtle Market Ticker ── */}
        <TradingViewTicker />

        {/* ── 3. Three Core Services (Clean White) ── */}
        <ServicesSection />

        {/* ── 4. AI Cryptocurrency Management System (Warm Ivory + Black Calc) ── */}
        <AiCryptoManagementSection />

        {/* ── 5. ATFC Reserve Deposit (Clean White) ── */}
        <AtfcDepositSection />

        {/* ── 6. Referral Tiers (Warm Ivory) ── */}
        <ReferralSection />

        {/* ── 7. Protocol Scale Metrics (Obsidian Black) ── */}
        <TotalCapitalSection />

        {/* ── 8. Testimonials (Clean White) ── */}
        <TestimonialsSection />
      </main>

      <Footer />

      <SecurityAuditModal
        isOpen={isAuditModalOpen}
        onClose={() => setIsAuditModalOpen(false)}
      />
    </div>
  );
}
