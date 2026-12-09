"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ShieldCheck, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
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
      {/* Clean Final CTA Band */}
      <section className="py-24 border-b border-[#1A1A1E] bg-[#0C0C0E]">
        <div className="max-w-3xl mx-auto px-5 sm:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-[#F4F3EF]">
            Ready to protect and grow your capital?
          </h2>
          <p className="text-sm sm:text-base text-[#9F9EA4] max-w-lg mx-auto leading-relaxed">
            Open a self-custodial account in under a minute with full smart-contract transparency.
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              href="/register"
              className="h-11 px-6 rounded-lg bg-[#D4AF37] hover:bg-[#E2C269] text-[#09090B] text-sm font-semibold inline-flex items-center gap-1.5 transition-colors no-underline"
            >
              <span>Open Account</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <button
              onClick={() => setIsAuditModalOpen(true)}
              className="h-11 px-5 rounded-lg border border-[#26262B] hover:bg-[#141417] text-[#F4F3EF] text-sm font-medium inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
              <span>Security Audit</span>
            </button>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="bg-[#09090B] py-16 text-[13px] text-[#9F9EA4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
            <div className="space-y-4">
              <Link href="/" className="flex items-center gap-2.5 no-underline">
                <BrandMark size={28} />
                <span className="text-[17px] font-bold tracking-[-0.03em] text-[#F4F3EF]">
                  Alpha<span className="font-normal text-[#D4AF37]">Assets</span>
                </span>
              </Link>
              <p className="text-xs text-[#68676E] leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold text-[#F4F3EF] uppercase tracking-wider mb-4">
                {t.footer.quickLinks}
              </h4>
              <ul className="space-y-2.5 text-xs">
                {[
                  { label: t.nav.home, href: "/" },
                  { label: t.nav.plans, href: "/plans" },
                  { label: t.nav.howItWorks, href: "/how-it-works" },
                  { label: t.nav.about, href: "/about" },
                  { label: t.nav.faq, href: "/faq" },
                  { label: t.nav.contact, href: "/contact" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[#9F9EA4] hover:text-[#F4F3EF] transition-colors no-underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold text-[#F4F3EF] uppercase tracking-wider mb-4">
                {t.footer.support}
              </h4>
              <ul className="space-y-3 text-xs text-[#9F9EA4]">
                <li className="flex items-center gap-2">
                  <Mail className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{cms.support_email}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{cms.support_phone}</span>
                </li>
                <li className="flex items-start gap-2 leading-snug">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <span>{cms.support_address}</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[11px] font-semibold text-[#F4F3EF] uppercase tracking-wider">
                {t.footer.selectLanguage}
              </h4>
              <LanguageSelector variant="footer" dropDirection="up" />
            </div>
          </div>

          <div className="pt-8 border-t border-[#1A1A1E] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#68676E]">
            <span>© {new Date().getFullYear()} AlphaAssets Inc. {t.footer.allRightsReserved}</span>
            <div className="flex gap-6">
              <Link href="/faq" className="hover:text-[#F4F3EF] transition-colors no-underline">{t.footer.privacyPolicy}</Link>
              <Link href="/faq" className="hover:text-[#F4F3EF] transition-colors no-underline">{t.footer.termsOfService}</Link>
              <Link href="/contact" className="hover:text-[#F4F3EF] transition-colors no-underline">{t.footer.support}</Link>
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
