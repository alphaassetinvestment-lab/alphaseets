"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X, LayoutDashboard, Loader2 } from "lucide-react";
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
    const handleScroll = () => setScrolled(window.scrollY > 8);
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
    { label: "Services", href: "/#services" },
    { label: "Portfolios", href: "/#ai-management" },
    { label: "Treasury", href: "/#atfc-deposit" },
    { label: "Affiliate", href: "/#referral" },
  ];

  const mobileNavItems = [
    ...navItems,
    { label: t.nav.howItWorks, href: "/how-it-works" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.faq, href: "/faq" },
  ];

  const handleNavClick = (href: string) => {
    setOpen(false);
    if (href.startsWith("/#") && pathname === "/") {
      const elem = document.getElementById(href.replace("/#", ""));
      if (elem) elem.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 h-16 bg-white/95 backdrop-blur-md border-b border-[#E5E5E0] transition-shadow duration-200 ${
          scrolled ? "shadow-[0_2px_12px_rgba(14,14,16,0.05)]" : ""
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-full flex items-center justify-between gap-6">
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2.5 text-[#0E0E10] no-underline shrink-0"
            aria-label="AlphaAssets Home"
          >
            <BrandMark size={30} />
            <span className="text-[18px] font-bold tracking-[-0.03em]">
              Alpha<span className="font-normal text-[#8F6F12]">Assets</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main Navigation">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => handleNavClick(item.href)}
                className="text-[13.5px] font-medium text-[#4A4A52] hover:text-[#0E0E10] transition-colors no-underline"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            {authLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#7A7A82]" />
            ) : user ? (
              <Link
                href="/dashboard"
                className="h-9 px-4 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors no-underline"
              >
                <LayoutDashboard className="w-3.5 h-3.5 text-[#C9A227]" />
                <span>{t.nav.myDashboard}</span>
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="text-[13.5px] font-semibold text-[#4A4A52] hover:text-[#0E0E10] transition-colors no-underline"
                >
                  {t.nav.signIn}
                </Link>
                <Link
                  href="/register"
                  className="h-9 px-4 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-[13px] font-semibold inline-flex items-center gap-1 transition-colors no-underline"
                >
                  <span>{t.nav.openAccount}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A227]" />
                </Link>
              </>
            )}
          </div>

          {/* Mobile Toggle */}
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label="Toggle Menu"
            className="md:hidden h-9 px-3 rounded-lg border border-[#E5E5E0] text-[#0E0E10] inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            <span>{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {open && (
        <div className="fixed inset-0 top-16 z-40 md:hidden flex flex-col">
          <div className="fixed inset-0 top-16 bg-black/30 backdrop-blur-xs" onClick={() => setOpen(false)} />
          <div
            ref={drawerRef}
            id="mobile-nav"
            className="relative z-50 bg-white border-b border-[#E5E5E0] px-6 py-6 space-y-6 shadow-xl"
          >
            <nav className="flex flex-col space-y-1">
              {mobileNavItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="py-2.5 text-[15px] font-medium text-[#4A4A52] hover:text-[#0E0E10] flex items-center justify-between no-underline"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#C9A227]" />
                </Link>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#E5E5E0] flex flex-col gap-2.5">
              {user ? (
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="h-11 rounded-lg bg-[#0E0E10] text-white text-sm font-semibold flex items-center justify-center gap-2 no-underline"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#C9A227]" />
                  <span>{t.nav.myDashboard}</span>
                </Link>
              ) : (
                <>
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="h-10 rounded-lg border border-[#E5E5E0] text-sm font-semibold text-[#0E0E10] flex items-center justify-center no-underline"
                  >
                    {t.nav.signIn}
                  </Link>
                  <Link
                    href="/register"
                    onClick={() => setOpen(false)}
                    className="h-11 rounded-lg bg-[#0E0E10] text-white text-sm font-semibold flex items-center justify-center gap-1.5 no-underline"
                  >
                    <span>{t.nav.openAccount}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C9A227]" />
                  </Link>
                </>
              )}
            </div>

            <div className="pt-3 border-t border-[#E5E5E0] flex items-center justify-between">
              <span className="text-xs text-[#7A7A82]">Language</span>
              <LanguageSelector variant="default" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
