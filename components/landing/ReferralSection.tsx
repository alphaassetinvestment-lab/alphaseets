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
    <section id="referral" className="py-24 sm:py-28 bg-[#FAF9F6] text-[#0B0B0D] border-b border-[#EAE8E1]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94741C] mb-3">
              Affiliate Program
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0B0B0D]">
              Three-tier partner commissions.
            </h2>
          </div>

          <Link
            href="/dashboard/referral"
            className="h-10 px-5 rounded-lg bg-[#09090B] hover:bg-[#1C1C20] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors no-underline w-fit"
          >
            <span>Get Referral Link</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LEVELS.map((lvl) => (
            <div
              key={lvl.tier}
              className="rounded-2xl bg-white border border-[#E7E5DF] hover:border-[#D4AF37] p-8 space-y-4 transition-colors"
            >
              <span className="text-[11px] font-mono uppercase tracking-wider text-[#71717A]">
                {lvl.tier}
              </span>
              <div className="text-4xl font-bold font-mono text-[#94741C]">
                {lvl.rate}
              </div>
              <h3 className="text-base font-semibold text-[#0B0B0D]">{lvl.title}</h3>
              <p className="text-sm text-[#52525B] leading-relaxed">{lvl.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
