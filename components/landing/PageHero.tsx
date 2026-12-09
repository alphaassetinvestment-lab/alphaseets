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
    <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#E5E5E0] hm-hero-bg text-[#0E0E10]">
      
      {/* Ambient Gold Radial Glow */}
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[300px] rounded-full bg-[#FBF7E9] blur-[120px]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(212,175,55,0.08)_1px,transparent_1px)] [background-size:26px_26px] opacity-60 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT COMMAND COLUMN */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#F7F7F5] border border-[#E5E5E0] text-xs text-[#4A4A52] font-medium">
                <Link href="/" className="hover:text-[#8F6F12] transition-colors no-underline">Home</Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#7A7A82]" />
                <span className="text-[#0E0E10] font-semibold">{breadcrumb}</span>
              </div>

              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#FBF7E9] border border-[#EEDCA3] text-[10px] font-semibold text-[#8F6F12] uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
                <span>Live System V2.4</span>
              </div>
            </div>

            <div className="hm-section-label">
              <Icon className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{badge}</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold text-[#0E0E10] tracking-tight leading-[1.1]">
              {title}{" "}
              {titleHighlight && (
                <span className="font-serif italic font-semibold hm-gradient-text">
                  {titleHighlight}
                </span>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#4A4A52] font-normal leading-relaxed max-w-xl">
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
                className="px-6 py-3 rounded-xl text-xs font-semibold bg-[#F7F7F5] border border-[#EEDCA3] text-[#0E0E10] hover:border-[#D4AF37]/60 hover:bg-[#F2F2EE] transition-all no-underline"
              >
                View Portfolio Dashboard
              </Link>
            </div>

            {stats && stats.length > 0 && (
              <div className="pt-6 border-t border-[#E5E5E0] grid grid-cols-3 gap-4 max-w-lg">
                {stats.map((s, i) => (
                  <div key={i} className="bg-white border border-[#E5E5E0] rounded-xl p-3">
                    <div className="text-base font-bold font-mono text-[#8F6F12]">{s.value}</div>
                    <div className="text-[10px] font-medium text-[#4A4A52] uppercase tracking-wider mt-0.5">{s.label}</div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* RIGHT HUD COLUMN */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-white border border-[#EEDCA3] rounded-2xl p-6 shadow-2xl space-y-4">
              
              <div className="flex items-center justify-between border-b border-[#E5E5E0] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
                  <span className="text-[10px] font-mono font-bold text-[#4A4A52] uppercase tracking-wider">SYSTEM HUD</span>
                </div>
                <span className="text-[10px] font-mono font-bold text-[#8F6F12] bg-[#FBF7E9] px-2.5 py-0.5 rounded-full border border-[#EEDCA3]">
                  REALTIME SECURE
                </span>
              </div>

              {hudContent ? (
                hudContent
              ) : (
                <div className="space-y-2 py-2 text-xs">
                  <div className="p-3 bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl flex items-center justify-between">
                    <span className="text-[#4A4A52] font-normal">Protocol Encryption</span>
                    <span className="font-mono font-semibold text-emerald-700">256-Bit SSL</span>
                  </div>
                  <div className="p-3 bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl flex items-center justify-between">
                    <span className="text-[#4A4A52] font-normal">Execution Engine</span>
                    <span className="font-mono font-semibold text-[#0E0E10]">Automated Edge</span>
                  </div>
                  <div className="p-3 bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl flex items-center justify-between">
                    <span className="text-[#4A4A52] font-normal">Payout Guarantee</span>
                    <span className="font-mono font-semibold text-[#8F6F12]">Double-Entry Ledger</span>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-[#E5E5E0] flex items-center justify-between text-[10px] font-medium text-[#4A4A52]">
                <div className="flex items-center space-x-1.5 text-[#C9A227]">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Audited Smart Protocol</span>
                </div>
                <span className="font-mono text-[#7A7A82]">ALPHA-ASSETS</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
