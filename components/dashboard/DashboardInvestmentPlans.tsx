"use client";

import React from "react";
import { TrendingUp, ArrowUpRight, ShieldCheck } from "lucide-react";

export interface DashboardPlanItem {
  id: string;
  name: string;
  badge?: string;
  description?: string;
  min_amount: number;
  max_amount: number;
  interest_rate: number;
  payout_interval_hours?: number;
  return_type: string;
  repeat_time: number;
  capital_back?: boolean;
}

interface DashboardInvestmentPlansProps {
  plans: DashboardPlanItem[];
  onSelectPlan: (planId: string) => void;
}

export default function DashboardInvestmentPlans({
  plans,
  onSelectPlan,
}: DashboardInvestmentPlansProps) {
  const formatCadence = (hours?: number) => {
    if (!hours || hours === 168) return "Weekly";
    if (hours === 24) return "Daily";
    if (hours === 1) return "Hourly";
    if (hours < 1) return `Every ${Math.round(hours * 60)}m`;
    return `Every ${hours}h`;
  };

  if (!plans || plans.length === 0) {
    return (
      <div className="rounded-2xl bg-white border border-[#E5E5E0] p-6 text-center text-xs text-[#7A7A82]">
        No active investment plans available yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-semibold text-[#0E0E10] tracking-tight">
            Available Investment Plans
          </h3>
          <p className="text-xs text-[#7A7A82] mt-0.5">
            Select a structured yield tier to deploy funds from your wallet
          </p>
        </div>
        <span className="text-xs font-mono text-[#8F6F12] bg-[#FBF7E9] border border-[#EEDCA3] px-2.5 py-1 rounded-full w-fit">
          {plans.length} Active Plan{plans.length === 1 ? "" : "s"}
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className="rounded-2xl bg-white border border-[#E5E5E0] hover:border-[#C9A227] p-6 flex flex-col justify-between gap-5 transition-colors shadow-[0_1px_3px_rgba(14,14,16,0.03)]"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#8F6F12] bg-[#FBF7E9] border border-[#EEDCA3] px-2 py-0.5 rounded-full">
                    {plan.badge || "Investment Tier"}
                  </span>
                  <h4 className="text-base font-bold text-[#0E0E10] mt-2">{plan.name}</h4>
                </div>
                <div className="w-9 h-9 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-center text-[#C9A227] shrink-0">
                  <TrendingUp className="w-4 h-4" />
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#EFEFEB] flex items-baseline justify-between">
                <div>
                  <span className="text-2xl font-bold font-mono text-[#0E0E10]">
                    {plan.interest_rate}%
                  </span>
                  <span className="text-xs text-[#7A7A82] ml-1.5">
                    / {formatCadence(plan.payout_interval_hours)}
                  </span>
                </div>
                <span className="text-[11px] font-mono font-semibold text-[#8F6F12]">
                  {plan.repeat_time} Cycles
                </span>
              </div>

              {plan.description && (
                <p className="text-xs text-[#4A4A52] leading-relaxed line-clamp-2">
                  {plan.description}
                </p>
              )}

              <div className="space-y-1.5 text-xs pt-2 border-t border-[#EFEFEB]">
                <div className="flex items-center justify-between">
                  <span className="text-[#7A7A82]">Min – Max</span>
                  <span className="font-mono font-semibold text-[#0E0E10]">
                    ${plan.min_amount.toLocaleString()} – ${plan.max_amount.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#7A7A82]">Capital Return</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {plan.capital_back !== false ? "100% Principal Back" : "Included in ROI"}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onSelectPlan(plan.id)}
              className="w-full h-10 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Invest in {plan.name}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A227]" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
