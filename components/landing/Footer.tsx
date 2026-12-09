"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/common/LanguageSelector";
import SecurityAuditModal from "@/components/landing/SecurityAuditModal";
import { BrandMark } from "@/components/common/BrandMark";

export default function Footer() {
  const { t } = useLanguage();
  const [isAuditModalOpen, setIsAuditModalOpen] = useState(false);
  const [cms, setCms] = useState({
    support_email: "support@alphaassets.io",
    support_phone: "+1 (800) 555-0100",
    support_address: "75 Wall Street, Financial District, New York, NY 10005",
    telegram_handle: "@alphaassets_official",
  });

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const { data } = await supabase.from("system_settings").select("*").single();
      if (data?.meta) setCms((prev) => ({ ...prev, ...data.meta }));
    })();
  }, []);

  return (
    <>
      {/* ── Luxury Gold & Obsidian Callout Band ── */}
      <section className="relative bg-gradient-to-b from-[#17130B] via-[#100E09] to-[#0A0A0C] text-[#F5F2EA] border-t border-[#D4AF37]/30 overflow-hidden">
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[220px] rounded-full bg-[#D4AF37]/15 blur-[100px]" />

        <div className="relative z-10 max-w-[1160px] mx-auto px-4 sm:px-6 py-20 text-center flex flex-col items-center justify-center">
          <p className="hm-section-label mb-4">
            Non-Custodial · Instant Settlement · Zero Holding Risk
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-[-0.035em] text-[#F5F2EA] max-w-2xl leading-[1.08]">
            Preserve &amp; compound wealth with{" "}
            <span className="font-serif italic font-semibold hm-gradient-text">automated AI precision.</span>
          </h2>
          <p className="max-w-lg text-base sm:text-lg text-[#A8A49B] mt-4 leading-relaxed font-normal">
            Borrow with flexible collateral, allocate to our AI Cryptocurrency Management System, and sleep easy with 24/7 liquidity crash protection.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <Link
              href="/dashboard"
              className="min-h-[48px] px-7 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_8px_28px_rgba(212,175,55,0.28)] cursor-pointer no-underline"
            >
              <span>Launch Private Vault</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <button
              onClick={() => setIsAuditModalOpen(true)}
              className="min-h-[48px] px-6 rounded-[10px] bg-[#141419] border border-[#D4AF37]/35 hover:border-[#D4AF37]/65 hover:bg-[#1C1C24] text-[#F5F2EA] text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Read Security Audit</span>
            </button>
          </div>
        </div>
      </section>

      {/* ── Main Obsidian Footer ── */}
      <footer className="bg-[#060608] border-t border-[#25252E] py-16 text-[13px] text-[#A8A49B] relative">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">

            {/* Brand Column */}
            <div className="space-y-4 md:col-span-1">
              <Link href="/" className="flex items-center gap-2.5 no-underline">
                <BrandMark size={34} />
                <span className="text-[19px] font-bold tracking-[-0.04em] text-[#F5F2EA]">
                  Alpha<span className="font-light text-[#D4AF37]">Assets</span>
                </span>
              </Link>
              
              <p className="text-[#A8A49B] leading-relaxed text-[13px] font-normal">
                {t.footer.description}
              </p>
              
              <button
                onClick={() => setIsAuditModalOpen(true)}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4AF37]/10 hover:bg-[#D4AF37]/18 border border-[#D4AF37]/30 text-[#F2D06B] text-xs font-semibold transition-all cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>{t.hero.securityAudited}</span>
              </button>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: t.nav.home,         href: "/" },
                  { label: t.nav.plans,        href: "/plans" },
                  { label: t.nav.howItWorks,   href: "/how-it-works" },
                  { label: t.nav.about,        href: "/about" },
                  { label: t.nav.faq,          href: "/faq" },
                  { label: t.nav.contact,      href: "/contact" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[#A8A49B] hover:text-[#F2D06B] transition-colors font-medium flex items-center gap-1.5 group no-underline"
                    >
                      <ArrowRight className="w-3 h-3 text-[#D4AF37] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                      <span>{l.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h4 className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest mb-4">
                {t.footer.support}
              </h4>
              <ul className="space-y-3 text-[#A8A49B] text-[13px]">
                <li className="flex items-center gap-2 font-normal hover:text-[#F5F2EA] transition-colors">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{cms.support_email}</span>
                </li>
                <li className="flex items-center gap-2 font-normal hover:text-[#F5F2EA] transition-colors">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{cms.support_phone}</span>
                </li>
                <li className="flex items-start gap-2 leading-snug">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{cms.support_address}</span>
                </li>
              </ul>
            </div>

            {/* Language Selector Column */}
            <div className="space-y-4">
              <h4 className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-widest mb-2">
                {t.footer.selectLanguage}
              </h4>
              <LanguageSelector variant="footer" dropDirection="up" />
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-8 border-t border-[#1E1E26] flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#6F6C65]">
            <span>© {new Date().getFullYear()} AlphaAssets Inc. {t.footer.allRightsReserved}</span>
            <div className="flex gap-6 font-medium">
              <Link href="/faq" className="hover:text-[#F2D06B] transition-colors no-underline">{t.footer.privacyPolicy}</Link>
              <Link href="/faq" className="hover:text-[#F2D06B] transition-colors no-underline">{t.footer.termsOfService}</Link>
              <Link href="/contact" className="hover:text-[#F2D06B] transition-colors no-underline">{t.footer.support}</Link>
            </div>
          </div>

        </div>

        <SecurityAuditModal
          isOpen={isAuditModalOpen}
          onClose={() => setIsAuditModalOpen(false)}
        />
      </footer>
    </>
  );
}
