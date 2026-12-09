"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, LayoutDashboard, Loader2, ShieldCheck } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { createClient } from "@/lib/supabase/client";
import LanguageSelector from "@/components/common/LanguageSelector";
import { BrandMark } from "@/components/common/BrandMark";
import { useLanguage } from "@/lib/i18n/LanguageContext";

export default function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = createClient();

    supabase.auth.getSession().then(({ data }: { data: { session: any } }) => {
      setUser(data?.session?.user ?? null);
      setAuthLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event: any, session: any) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const navItems = [
    { label: "Services",      href: "/#services" },
    { label: "AI Management", href: "/#ai-management" },
    { label: "ATFC Vault",    href: "/#atfc-deposit" },
    { label: "Affiliate",     href: "/#referral" },
  ];

  const mobileNavItems = [
    ...navItems,
    { label: t.nav.howItWorks, href: "/how-it-works" },
    { label: t.nav.about,      href: "/about" },
    { label: t.nav.faq,        href: "/faq" },
  ];

  const handleNavClick = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      const targetId = href.replace("/#", "");
      const elem = document.getElementById(targetId);
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 bg-[#0A0A0C]/90 backdrop-blur-xl border-b border-[#25252E] transition-all duration-200 ${
          scrolled ? "shadow-[0_8px_30px_rgba(0,0,0,0.6)] border-[#D4AF37]/20" : ""
        }`}
      >
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-6">

          {/* Brand Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-3 text-[#F5F2EA] no-underline group shrink-0"
            aria-label="AlphaAssets Home"
          >
            <BrandMark size={36} className="group-hover:scale-105 transition-transform duration-200" />
            <span className="whitespace-nowrap text-[22px] sm:text-[23px] font-bold tracking-[-0.04em]">
              Alpha<span className="font-light text-[#D4AF37]">Assets</span>
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            className="hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full bg-[#111115] border border-[#25252E]"
            aria-label="Main Navigation"
          >
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`whitespace-nowrap rounded-full px-4 py-1.5 text-[14px] font-medium transition-all no-underline ${
                    isActive
                      ? "text-[#0A0A0C] font-semibold bg-[#D4AF37]"
                      : "text-[#A8A49B] hover:text-[#F2D06B] hover:bg-[#1A1A22]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Actions */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {authLoading ? (
              <div className="min-h-[38px] px-4 flex items-center justify-center">
                <Loader2 className="w-4 h-4 animate-spin text-[#D4AF37]" />
              </div>
            ) : user ? (
              <Link
                href="/dashboard"
                className="min-h-[40px] px-4.5 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-[13.5px] font-bold inline-flex items-center gap-2 transition-all shadow-[0_4px_18px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer no-underline"
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>{t.nav.myDashboard}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2.5">
                <Link
                  href="/login"
                  className="text-[14px] font-semibold text-[#A8A49B] hover:text-[#F2D06B] transition-colors px-3 py-1.5 no-underline whitespace-nowrap"
                >
                  {t.nav.signIn}
                </Link>
                <Link
                  href="/register"
                  className="min-h-[40px] px-4.5 rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-[13.5px] font-bold inline-flex items-center gap-1.5 transition-all shadow-[0_4px_18px_rgba(212,175,55,0.25)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer no-underline whitespace-nowrap"
                >
                  <span>{t.nav.openAccount}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label="Toggle Mobile Navigation"
              className="min-h-[36px] px-3.5 rounded-[8px] border border-[#D4AF37]/30 text-[13px] font-semibold text-[#F5F2EA] bg-[#141419] hover:bg-[#1C1C24] inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              {open ? <X className="w-4 h-4 text-[#D4AF37]" /> : <Menu className="w-4 h-4 text-[#D4AF37]" />}
              <span>{open ? "Close" : "Menu"}</span>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer & Backdrop */}
      {open && (
        <div className="fixed inset-0 top-20 z-40 md:hidden flex flex-col">
          <div
            className="fixed inset-0 top-20 bg-black/70 backdrop-blur-sm transition-opacity"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div
            ref={drawerRef}
            id="mobile-nav"
            className="relative z-50 bg-[#0D0D11] border-b border-[#D4AF37]/25 px-5 py-6 space-y-5 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto animate-in slide-in-from-top-2 duration-200"
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#25252E]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                <span className="text-[12px] font-mono font-bold uppercase tracking-wider text-[#A8A49B]">
                  AlphaAssets Private Rails
                </span>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold bg-[#D4AF37]/10 text-[#F2D06B] border border-[#D4AF37]/30">
                <ShieldCheck className="w-3 h-3 text-[#D4AF37]" />
                Audited
              </span>
            </div>

            <nav className="flex flex-col space-y-1">
              {mobileNavItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`px-4 py-3 rounded-[10px] text-[15px] font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-[#D4AF37]/15 text-[#F2D06B] font-bold"
                        : "text-[#A8A49B] hover:bg-[#16161C] hover:text-[#F5F2EA]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#D4AF37]/70" />
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-[#25252E] flex flex-col gap-2.5">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="w-full min-h-[44px] rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] text-[#0A0A0C] text-[14px] font-bold flex items-center justify-center gap-2 shadow-xs active:scale-[0.98] transition-transform"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>{t.nav.myDashboard}</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="w-full min-h-[42px] rounded-[10px] border border-[#D4AF37]/30 text-center text-[13.5px] font-semibold text-[#F5F2EA] hover:bg-[#16161C] flex items-center justify-center transition-colors"
                  >
                    {t.nav.signIn}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="w-full min-h-[44px] rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] text-[#0A0A0C] text-center text-[14px] font-bold flex items-center justify-center gap-1.5 shadow-xs active:scale-[0.98] transition-transform"
                  >
                    <span>{t.nav.openAccount}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-[#25252E] flex items-center justify-between">
              <span className="text-xs font-medium text-[#A8A49B]">Language</span>
              <LanguageSelector variant="default" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
