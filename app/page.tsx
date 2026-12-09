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
    hero_badge: "Non-Custodial AI Wealth Protocol",
    hero_title: "Autonomous capital,",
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
    <div className="min-h-screen bg-[#09090B] text-[#F4F3EF] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ── 1. Clean Minimalist Hero ── */}
        <section className="py-24 sm:py-32 border-b border-[#1A1A1E]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
              {/* Left Narrative */}
              <div className="lg:col-span-7 space-y-8">
                <p className="hm-section-label">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>{cms.hero_badge}</span>
                </p>

                <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.06] text-[#F4F3EF]">
                  {cms.hero_title}
                  <br />
                  <span className="text-[#D4AF37]">{cms.hero_title_highlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-[#9F9EA4] max-w-lg leading-relaxed font-normal">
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
                    className="h-12 px-6 rounded-lg border border-[#26262B] hover:border-[#3A3A42] hover:bg-[#111113] text-[#F4F3EF] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                    <span>{cms.hero_secondary_cta}</span>
                  </button>
                </div>
              </div>

              {/* Right Calm Vault Snapshot */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#111113] border border-[#202024] p-8 space-y-8">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#68676E]">
                      Escrow Vault #4819
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#D4AF37]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                      Protected
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-[#9F9EA4] mb-1.5">Total Escrowed Value</p>
                    <p className="text-4xl font-bold font-mono tracking-tight text-[#F4F3EF]">
                      $124,500<span className="text-[#68676E]">.00</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#1E1E22]">
                    <div>
                      <p className="text-[11px] text-[#68676E] mb-1">Credit Line</p>
                      <p className="text-sm font-semibold font-mono text-[#F4F3EF]">70% LTV</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#68676E] mb-1">AI Rebalance</p>
                      <p className="text-sm font-semibold font-mono text-[#D4AF37]">Active</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#68676E] mb-1">Custody</p>
                      <p className="text-sm font-semibold font-mono text-[#F4F3EF]">Self</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Subtle Market Ticker ── */}
        <TradingViewTicker />

        {/* ── 3. Three Core Services ── */}
        <ServicesSection />

        {/* ── 4. AI Cryptocurrency Management System ── */}
        <AiCryptoManagementSection />

        {/* ── 5. ATFC Reserve Deposit ── */}
        <AtfcDepositSection />

        {/* ── 6. Referral Tiers ── */}
        <ReferralSection />

        {/* ── 7. Protocol Scale Metrics ── */}
        <TotalCapitalSection />

        {/* ── 8. Testimonials ── */}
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
