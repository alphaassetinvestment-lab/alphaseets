"use client";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PageHero from "@/components/landing/PageHero";
import HowItWorks from "@/components/landing/HowItWorks";
import FeaturesGrid from "@/components/landing/FeaturesGrid";
import { ShieldCheck, Wallet, Sliders, ShieldAlert } from "lucide-react";

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#A8A49B] flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-1 relative z-10 pb-16">
        
        {/* Architectural 2-Column Hero */}
        <PageHero
          badge="3-Step Non-Custodial Protocol"
          title="Deposit, Set Rules & Protect"
          titleHighlight="Your Capital From Crashes"
          subtitle="Learn how our smart contract escrow vaults pair with autonomous AI risk telemetry to shield your portfolio against drawdowns while preserving master private key custody."
          icon={ShieldCheck}
          breadcrumb="How It Works"
          stats={[
            { label: "Vault Deployment", value: "< 2 Mins" },
            { label: "Private Keys", value: "100% Self-Custodial" },
            { label: "AI Execution", value: "24/7 Automated" },
          ]}
          hudContent={
            <div className="space-y-2 py-1 text-xs font-medium">
              <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-[#141419] border border-[#25252E]">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#F2D06B] font-extrabold flex items-center justify-center text-[10px]">1</div>
                <span className="font-extrabold text-[#F5F2EA]">Deposit to Personal Vault</span>
              </div>
              <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-[#141419] border border-[#25252E]">
                <div className="w-6 h-6 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 text-[#F2D06B] font-extrabold flex items-center justify-center text-[10px]">2</div>
                <span className="font-extrabold text-[#F5F2EA]">Set AI Protection Rules</span>
              </div>
              <div className="flex items-center space-x-3 p-2.5 rounded-xl bg-[#D4AF37]/5 border border-[#D4AF37]/30">
                <div className="w-6 h-6 rounded-lg bg-[#19160E] text-[#D4AF37] font-extrabold flex items-center justify-center text-[10px]">3</div>
                <span className="font-extrabold text-[#F5F2EA]">Sleep Easy While AI Secures Capital</span>
              </div>
            </div>
          }
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <HowItWorks />
          <FeaturesGrid />
        </div>
      </main>

      <Footer />
    </div>
  );
}
