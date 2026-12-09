"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const LEVELS = [
  {
    tier: "Tier 01 · Direct",
    rate: "5%",
    title: "Direct Referrals",
    description: "Instant commission on every 1st-degree investor registered via your link.",
  },
  {
    tier: "Tier 02 · Secondary",
    rate: "3%",
    title: "Secondary Network",
    description: "Ongoing earnings from 2nd-degree investors invited by your direct partners.",
  },
  {
    tier: "Tier 03 · Extended",
    rate: "1%",
    title: "Tertiary Downline",
    description: "Recursive volume rewards across your 3rd-degree extended partner network.",
  },
];

export default function ReferralSection() {
  return (
    <section id="referral" className="py-24 sm:py-28 border-b border-[#1A1A1E]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="hm-section-label mb-3">Affiliate Program</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F3EF]">
              Three-tier partner commissions.
            </h2>
          </div>

          <Link
            href="/dashboard/referral"
            className="h-10 px-5 rounded-lg border border-[#26262B] hover:border-[#D4AF37]/50 text-[#F4F3EF] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors no-underline w-fit"
          >
            <span>Get Referral Link</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEVELS.map((lvl) => (
            <div
              key={lvl.tier}
              className="rounded-2xl bg-[#111113] border border-[#202024] p-8 space-y-4"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#68676E]">
                {lvl.tier}
              </span>
              <div className="text-4xl font-bold font-mono text-[#D4AF37]">
                {lvl.rate}
              </div>
              <h3 className="text-base font-semibold text-[#F4F3EF]">{lvl.title}</h3>
              <p className="text-sm text-[#9F9EA4] leading-relaxed">{lvl.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
