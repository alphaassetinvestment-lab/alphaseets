"use client";

import Link from "next/link";
import { ChevronRight, Sparkles, LucideIcon, ArrowRight, ShieldCheck } from "lucide-react";

interface StatItem {
  label: string;
  value: string;
}

interface PageHeroProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  subtitle: string;
  icon?: LucideIcon;
  breadcrumb: string;
  stats?: StatItem[];
  ctaText?: string;
  ctaHref?: string;
  hudContent?: React.ReactNode;
}

export default function PageHero({
  badge = "Institutional Protocol",
  title,
  titleHighlight,
  subtitle,
  icon: Icon = Sparkles,
  breadcrumb,
  stats = [
    { label: "Assets Deposited", value: "$28.4M+" },
    { label: "Daily Payouts", value: "100% On-Time" },
    { label: "Security Level", value: "256-Bit SSL" },
  ],
  ctaText = "Get Started",
  ctaHref = "/register",
  hudContent,
}: PageHeroProps) {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#25252E] hm-hero-bg text-[#F5F2EA]">
      
      {/* Ambient Gold Radial Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-[#D4AF37]/12 blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.08)_1px,transparent_1px)] [background-size:26px_26px] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT COMMAND COLUMN */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#141419] border border-[#25252E] text-xs text-[#A8A49B] font-medium">
                <Link href="/" className="hover:text-[#F2D06B] transition-colors no-underline">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#6F6C65]" />
                <span className="text-[#F5F2EA] font-semibold">{breadcrumb}</span>
              </div>

              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[10px] font-semibold text-[#F2D06B] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                <span>Live System V2.4</span>
              </div>
            </div>

            <div className="hm-section-label">
              <Icon className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#F5F2EA] tracking-tight leading-[1.1]">
              {title}{" "}
              {titleHighlight && (
                <span className="font-serif italic font-semibold hm-gradient-text">
                  {titleHighlight}
                </span>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#A8A49B] font-normal leading-relaxed max-w-xl">
              {subtitle}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                href={ctaHref}
                className="minimal-btn-primary px-7 py-3 rounded-xl text-xs font-bold flex items-center space-x-2 cursor-pointer no-underline"
              >
                <span>{ctaText}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/dashboard"
                className="px-6 py-3 rounded-xl text-xs font-semibold bg-[#141419] border border-[#D4AF37]/30 text-[#F5F2EA] hover:border-[#D4AF37]/60 hover:bg-[#1C1C24] transition-all no-underline"
              >
                View Portfolio Dashboard
              </Link>
            </div>

            {stats && stats.length > 0 && (
              <div className="pt-6 border-t border-[#25252E] grid grid-cols-3 gap-4 max-w-lg">
                {stats.map((s, i) => (
                  <div key={i} className="bg-[#111115] border border-[#25252E] rounded-xl p-3">
                    <div className="text-base font-bold font-mono text-[#F2D06B]">{s.value}</div>
                    <div className="text-[10px] font-medium text-[#A8A49B] uppercase tracking-wider mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* RIGHT HUD COLUMN */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-[#111115] border border-[#D4AF37]/30 rounded-2xl p-6 shadow-2xl space-y-4">
              
              <div className="flex items-center justify-between border-b border-[#25252E] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  <span className="text-[10px] font-mono font-bold text-[#A8A49B] uppercase tracking-wider">SYSTEM HUD</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#F2D06B] bg-[#D4AF37]/12 px-2.5 py-0.5 rounded-full border border-[#D4AF37]/30">
                  REALTIME SECURE
                </span>
              </div>

              {hudContent ? (
                hudContent
              ) : (
                <div className="space-y-2 py-2 text-xs">
                  <div className="p-3 bg-[#0D0D11] border border-[#25252E] rounded-xl flex items-center justify-between">
                    <span className="text-[#A8A49B] font-normal">Protocol Encryption</span>
                    <span className="font-mono font-semibold text-emerald-400">256-Bit SSL</span>
                  </div>
                  <div className="p-3 bg-[#0D0D11] border border-[#25252E] rounded-xl flex items-center justify-between">
                    <span className="text-[#A8A49B] font-normal">Execution Engine</span>
                    <span className="font-mono font-semibold text-[#F5F2EA]">Automated Edge</span>
                  </div>
                  <div className="p-3 bg-[#0D0D11] border border-[#25252E] rounded-xl flex items-center justify-between">
                    <span className="text-[#A8A49B] font-normal">Payout Guarantee</span>
                    <span className="font-mono font-semibold text-[#F2D06B]">Double-Entry Ledger</span>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#25252E] flex items-center justify-between text-[10px] font-medium text-[#A8A49B]">
                <div className="flex items-center space-x-1.5 text-[#D4AF37]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Audited Smart Protocol</span>
                </div>
                <span className="font-mono text-[#6F6C65]">ALPHA-ASSETS</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
