"use client";

import { TrendingUp, Users, CheckCircle2, Zap } from "lucide-react";

export default function TotalCapitalSection() {
  const metrics = [
    {
      label: "Total Investment Capital",
      value: "$256,480,000+",
      sub: "Active capital secured in smart escrow",
      icon: TrendingUp,
    },
    {
      label: "Active Investor Vaults",
      value: "124,500+",
      sub: "Self-custodial wallets connected",
      icon: Users,
    },
    {
      label: "Total Payouts Disbursed",
      value: "$48,250,000+",
      sub: "100% automated weekly & daily withdrawals",
      icon: CheckCircle2,
    },
    {
      label: "AI Engine Uptime",
      value: "99.98%",
      sub: "Continuous telemetry & crash protection",
      icon: Zap,
    },
  ];

  return (
    <section id="capital" className="py-24 border-t border-[#25252E] bg-[#0D0D11] text-[#F5F2EA]">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
        
        <div className="rounded-[20px] bg-gradient-to-br from-[#17140D] via-[#111115] to-[#0A0A0C] border border-[#D4AF37]/30 text-[#F5F2EA] p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
          <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D4AF37]/10 blur-[100px]" />

          <div className="relative z-10 max-w-2xl mb-12">
            <p className="hm-section-label mb-4">
              <span>Verifiable Protocol Metrics</span>
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] leading-[1.08]">
              Institutional scale,{" "}
              <span className="font-serif italic font-semibold hm-gradient-text">proven on-chain.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#A8A49B] mt-3 leading-relaxed font-normal">
              Real-time telemetry aggregated across all deployed smart contracts, AI cryptocurrency management strategies, and connected investor vaults.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {metrics.map((m, idx) => {
              const Icon = m.icon;
              return (
                <div
                  key={idx}
                  className="rounded-[14px] border border-[#25252E] hover:border-[#D4AF37]/45 bg-[#0A0A0C]/75 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[10px] uppercase font-mono font-bold tracking-[0.12em] text-[#D4AF37]">
                        {m.label}
                      </span>
                      <Icon className="w-4 h-4 text-[#D4AF37]" />
                    </div>

                    <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F5F2EA] tracking-tight">
                      {m.value}
                    </div>
                  </div>

                  <div className="pt-3 mt-4 border-t border-[#25252E] text-[11px] text-[#A8A49B] font-normal">
                    {m.sub}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
