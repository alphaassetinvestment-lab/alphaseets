"use client";

import { Check, ArrowRight } from "lucide-react";
import Link from "next/link";

interface ReferralTier {
  level: string;
  tag: string;
  rate: string;
  title: string;
  subtitle: string;
  example: string;
  featured?: boolean;
}

const LEVELS: ReferralTier[] = [
  {
    level: "01",
    tag: "Level 1 · Direct",
    rate: "5%",
    title: "Direct Invited Investors",
    subtitle: "Immediate 1st-degree referrals registering through your personal link.",
    example: "Earn $500 on $10,000 deposit volume",
    featured: true,
  },
  {
    level: "02",
    tag: "Level 2 · Secondary",
    rate: "3%",
    title: "Secondary Downline",
    subtitle: "2nd-degree investors invited by your direct network members.",
    example: "Earn $300 on $10,000 deposit volume",
  },
  {
    level: "03",
    tag: "Level 3 · Extended",
    rate: "1%",
    title: "Tertiary Network",
    subtitle: "3rd-degree extended downline volume generating recursive rewards.",
    example: "Earn $100 on $10,000 deposit volume",
  },
];

export default function ReferralSection() {
  return (
    <section id="referral" className="py-24 border-t border-[#25252E] bg-[#0A0A0C] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="mb-14 max-w-2xl">
          <p className="hm-section-label mb-4">
            <span>Affiliate Rewards · 3 Concentric Tiers</span>
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
            Earn lifetime multi-tier{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">referral commissions.</span>
          </h2>
          <p className="text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            Invite partners, traders, and community members. Receive instant automated commission payouts whenever your network deploys capital.
          </p>
        </div>

        {/* 3 Luxury Tier Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mb-10">
          {LEVELS.map((lvl) => (
            <div
              key={lvl.level}
              className={`flex flex-col justify-between rounded-[16px] border p-7 transition-all duration-200 hover:-translate-y-1 ${
                lvl.featured
                  ? "bg-gradient-to-b from-[#1A160D] via-[#121216] to-[#111115] border-[#D4AF37]/45 shadow-[0_14px_40px_rgba(212,175,55,0.12)]"
                  : "bg-[#111115] border-[#25252E] hover:border-[#D4AF37]/40"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-[0.12em] px-2.5 py-1 rounded-full bg-[#D4AF37]/12 text-[#F2D06B] border border-[#D4AF37]/30">
                    {lvl.tag}
                  </span>
                  <span className="font-mono text-sm font-bold text-[#D4AF37]/70">
                    {lvl.level}
                  </span>
                </div>

                <div className="p-4 rounded-[12px] bg-[#0D0D11] border border-[#25252E] mb-5 flex items-baseline justify-between">
                  <span className="text-4xl font-bold font-mono text-[#F2D06B]">{lvl.rate}</span>
                  <span className="text-xs text-[#A8A49B] font-mono font-semibold">Commission</span>
                </div>

                <h3 className="text-xl font-bold text-[#F5F2EA] mb-1.5 tracking-tight">{lvl.title}</h3>
                <p className="text-xs sm:text-[13px] text-[#A8A49B] leading-relaxed mb-4 font-normal">{lvl.subtitle}</p>
              </div>

              <div className="pt-4 border-t border-[#25252E] text-xs font-mono font-semibold text-[#F5F2EA] flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{lvl.example}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Action Callout */}
        <div className="bg-[#111115] border border-[#D4AF37]/30 rounded-[16px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="text-base font-bold text-[#F5F2EA]">
              Ready to start earning referral rewards?
            </h4>
            <p className="text-xs sm:text-sm text-[#A8A49B]">
              Zero active capital deposit required. Generate your unique link inside the dashboard immediately.
            </p>
          </div>

          <Link
            href="/dashboard/referral"
            className="px-6 py-3 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-[0_6px_22px_rgba(212,175,55,0.25)] shrink-0 no-underline"
          >
            <span>Get Referral Link</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
