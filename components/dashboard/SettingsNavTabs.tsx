"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, ShieldCheck, Key } from "lucide-react";

export default function SettingsNavTabs() {
  const pathname = usePathname();

  const tabs = [
    {
      label: "Account Profile & Payout",
      href: "/dashboard/profile",
      icon: User,
    },
    {
      label: "Identity Verification (KYC)",
      href: "/dashboard/kyc",
      icon: ShieldCheck,
    },
    {
      label: "Two-Factor Security (2FA)",
      href: "/dashboard/two-factor",
      icon: Key,
    },
  ];

  return (
    <div className="flex items-center gap-1.5 p-1 bg-[#1A1A22] rounded-xl border border-[#25252E] overflow-x-auto mb-6">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = pathname === tab.href;
        return (
          <Link
            key={tab.href}
            href={tab.href}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
              isActive
                ? "bg-[#111115] text-[#F5F2EA] shadow-xs border border-[#25252E]"
                : "text-[#A8A49B] hover:text-[#F5F2EA] hover:bg-[#111115]/60"
            }`}
          >
            <Icon className={`w-3.5 h-3.5 ${isActive ? "text-[#F2D06B]" : "text-slate-400"}`} />
            <span>{tab.label}</span>
          </Link>
        );
      })}
    </div>
  );
}

