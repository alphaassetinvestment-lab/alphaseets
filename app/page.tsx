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
    <div className="min-h-screen bg-white text-[#0E0E10] flex flex-col font-sans">
      <Navbar />

      <main className="flex-1">
        {/* ── 1. Clean White Hero (Primary Black, Secondary Gold, Tertiary White) ── */}
        <section className="py-20 sm:py-28 bg-white border-b border-[#E5E5E0]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
              {/* Left Narrative */}
              <div className="lg:col-span-7 space-y-7">
                <p className="hm-section-label">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                  <span>{cms.hero_badge}</span>
                </p>

                <h1 className="text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.06] text-[#0E0E10]">
                  {cms.hero_title}
                  <br />
                  <span className="text-[#C9A227]">{cms.hero_title_highlight}</span>
                </h1>

                <p className="text-base sm:text-lg text-[#4A4A52] max-w-lg leading-relaxed font-normal">
                  {cms.hero_subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href="/dashboard"
                    className="h-12 px-7 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-sm font-semibold inline-flex items-center gap-2 transition-colors no-underline"
                  >
                    <span>{cms.hero_primary_cta}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C9A227]" />
                  </Link>

                  <button
                    onClick={() => setIsAuditModalOpen(true)}
                    className="h-12 px-6 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-[#0E0E10] text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4 text-[#C9A227]" />
                    <span>{cms.hero_secondary_cta}</span>
                  </button>
                </div>
              </div>

              {/* Right Vault Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#F7F7F5] border border-[#E5E5E0] p-6 sm:p-8 space-y-8">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#7A7A82]">
                      Escrow Vault #4819
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-[#8F6F12] bg-[#FBF7E9] border border-[#EEDCA3] px-2.5 py-0.5 rounded-full shrink-0">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
                      Protected
                    </span>
                  </div>

                  <div>
                    <p className="text-xs text-[#7A7A82] mb-1.5">Total Escrowed Value</p>
                    <p className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-[#0E0E10]">
                      $124,500<span className="text-[#7A7A82]">.00</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-4 pt-6 border-t border-[#E5E5E0]">
                    <div>
                      <p className="text-[11px] text-[#7A7A82] mb-1">Credit Line</p>
                      <p className="text-sm font-semibold font-mono text-[#0E0E10]">70% LTV</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#7A7A82] mb-1">Rebalancing</p>
                      <p className="text-sm font-semibold font-mono text-[#8F6F12]">Active</p>
                    </div>
                    <div>
                      <p className="text-[11px] text-[#7A7A82] mb-1">Custody</p>
                      <p className="text-sm font-semibold font-mono text-[#0E0E10]">Self</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 2. Clean Light Market Ticker ── */}
        <TradingViewTicker />

        {/* ── 3. Three Core Services ── */}
        <ServicesSection />

        {/* ── 4. Multi-Asset Portfolios ── */}
        <AiCryptoManagementSection />

        {/* ── 5. USDT Treasury Settlement ── */}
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
