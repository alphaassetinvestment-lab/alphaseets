"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ShieldAlert, LayoutDashboard, Users, ArrowDownRight,
  ArrowUpRight, TrendingUp, Share2, FileCheck, Settings,
  ArrowLeft, LogOut, Menu, X, CreditCard, Wallet,
  FileText, Newspaper, Layout, Mail, ShieldCheck, Wrench,
  Search, Bell, Globe, MessageSquare
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/common/LanguageSelector";
import { BrandMark } from "@/components/common/BrandMark";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname  = usePathname();
  const router    = useRouter();
  const { t }     = useLanguage();
  const [ready,      setReady]      = useState(false);
  const [adminEmail, setAdminEmail] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const verified = useRef(false);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightQuery, setSpotlightQuery] = useState("");
  const [spotlightResults, setSpotlightResults] = useState<any[]>([]);
  const [realtimeToast, setRealtimeToast] = useState<{ title: string; desc: string } | null>(null);

  useEffect(() => {
    if (verified.current) return;
    verified.current = true;

    (async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) { router.replace("/login"); return; }

      const { data: profile } = await supabase
        .from("profiles").select("role").eq("id", user.id).maybeSingle();

      const metaRole = user.user_metadata?.role as string | undefined;
      const isAdmin = metaRole === "admin" || profile?.role === "admin";

      if (!isAdmin) {
        router.replace("/dashboard");
        return;
      }

      setAdminEmail(user.email ?? "");
      setReady(true);

      const depositsChannel = supabase
        .channel("admin-realtime-deposits")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "deposits" },
          (payload: any) => {
            setRealtimeToast({
              title: "New Deposit Request!",
              desc: `Amount: $${payload.new.amount} via ${payload.new.gateway}`,
            });
            setTimeout(() => setRealtimeToast(null), 5000);
          }
        )
        .subscribe();

      const withdrawChannel = supabase
        .channel("admin-realtime-withdraws")
        .on(
          "postgres_changes",
          { event: "INSERT", schema: "public", table: "withdrawals" },
          (payload: any) => {
            setRealtimeToast({
              title: "New Withdrawal Request!",
              desc: `Amount: $${payload.new.amount} via ${payload.new.method_name}`,
            });
            setTimeout(() => setRealtimeToast(null), 5000);
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(depositsChannel);
        supabase.removeChannel(withdrawChannel);
      };
    })();
  }, [router]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSpotlightSearch = async (q: string) => {
    setSpotlightQuery(q);
    if (!q.trim()) { setSpotlightResults([]); return; }

    const supabase = createClient();
    const { data: users } = await supabase
      .from("profiles")
      .select("id, email, full_name")
      .or(`email.ilike.%${q}%,full_name.ilike.%${q}%`)
      .limit(5);

    const formatted = (users || []).map((u: any) => ({
      type: "User Profile",
      title: u.full_name || u.email,
      subtitle: u.email,
      href: "/admin/users",
    }));

    setSpotlightResults(formatted);
  };

  const handleLogout = async () => {
    await createClient().auth.signOut();
    router.push("/login");
  };

  const navItems = [
    { label: t.admin.dashboard,         href: "/admin",                  icon: LayoutDashboard },
    { label: t.admin.userManagement,   href: "/admin/users",            icon: Users },
    { label: t.admin.depositRequests,  href: "/admin/deposits",         icon: ArrowDownRight },
    { label: t.admin.paymentGateways,  href: "/admin/gateways",         icon: CreditCard },
    { label: t.admin.withdrawRequests, href: "/admin/withdrawals",      icon: ArrowUpRight },
    { label: t.admin.withdrawMethods,  href: "/admin/withdraw-methods", icon: Wallet },
    { label: t.admin.investmentPlans,  href: "/admin/plans",            icon: TrendingUp },
    { label: t.admin.referralLevels,   href: "/admin/referrals",        icon: Share2 },
    { label: t.admin.kycDocuments,     href: "/admin/kyc",              icon: FileCheck },
    { label: t.admin.financialReports, href: "/admin/reports",          icon: FileText },
    { label: t.admin.blogNewsCms,      href: "/admin/blogs",            icon: Newspaper },
    { label: t.admin.landingPageCms,   href: "/admin/cms",              icon: Layout },
    { label: t.admin.emailBroadcast,   href: "/admin/email",            icon: Mail },
    { label: "Support Tickets",        href: "/admin/support",          icon: MessageSquare },
    { label: t.admin.staffRoles,       href: "/admin/staff",            icon: ShieldCheck },
    { label: t.admin.systemMaintenance,href: "/admin/maintenance",      icon: Wrench },
    { label: t.admin.systemSettings,   href: "/admin/settings",         icon: Settings },
  ];

  const adminInitial = (adminEmail || "A").charAt(0).toUpperCase();

  if (!ready) {
    return (
      <div className="h-screen bg-[#F7F7F5] flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-7 h-7 border-2 border-[#C9A227] border-t-transparent rounded-full animate-spin" />
          <span className="text-[13px] font-medium text-[#4A4A52]">Verifying admin access…</span>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen overflow-hidden bg-[#F7F7F5] text-[#0E0E10] flex flex-col md:flex-row relative">

      {/* Realtime Live Toast Alert */}
      {realtimeToast && (
        <div className="fixed top-4 right-4 z-50 bg-white border border-[#EEDCA3] rounded-xl p-4 shadow-xl flex items-center gap-3 animate-fade-in">
          <div className="w-8 h-8 rounded-lg bg-[#FBF7E9] border border-[#EEDCA3] flex items-center justify-center">
            <Bell className="w-4 h-4 text-[#C9A227]" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-[#0E0E10]">{realtimeToast.title}</div>
            <div className="text-[12px] text-[#4A4A52] font-mono tabular-nums">{realtimeToast.desc}</div>
          </div>
        </div>
      )}

      {/* Mobile top bar */}
      <div className="md:hidden bg-white border-b border-[#E5E5E0] px-4 h-14 flex items-center justify-between sticky top-0 z-50 flex-shrink-0">
        <div className="flex items-center gap-2">
          <Link href="/" className="p-1.5 rounded-lg border border-[#E5E5E0] text-[#4A4A52] hover:text-[#0E0E10] flex items-center gap-1 text-[11px] font-semibold mr-1 no-underline">
            <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Site</span>
          </Link>
          <BrandMark size={26} />
          <span className="text-[14px] font-bold text-[#0E0E10] tracking-tight">
            Alpha<span className="text-[#8F6F12] font-normal">Assets</span> <span className="text-[#7A7A82] font-normal">Admin</span>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector variant="compact" />
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="p-1.5 rounded-lg border border-[#E5E5E0] text-[#0E0E10] hover:bg-[#F7F7F5]">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/35 backdrop-blur-xs md:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* CRISP WHITE ADMIN SIDEBAR */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#E5E5E0]
        flex flex-col flex-shrink-0 transition-transform duration-200
        md:static md:translate-x-0 md:h-screen
        ${mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
      `}>
        {/* Logo Header */}
        <div className="flex items-center justify-between px-5 h-16 border-b border-[#E5E5E0] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#0E0E10] flex items-center justify-center">
              <ShieldAlert className="w-4 h-4 text-[#C9A227]" />
            </div>
            <div>
              <div className="text-[15px] font-bold text-[#0E0E10] tracking-tight leading-none">
                Alpha<span className="text-[#8F6F12] font-normal">Assets</span>
              </div>
              <div className="text-[10px] text-[#7A7A82] font-medium mt-0.5">{t.admin.adminControlPanel}</div>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-1 text-[#7A7A82] hover:text-[#0E0E10]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav list */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-0.5">
          {navItems.map(({ label, href, icon: Icon }) => {
            const cleanHref = href.split(" ")[0];
            const active = pathname === cleanHref;
            return (
              <Link key={cleanHref} href={cleanHref} onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors border no-underline ${
                  active
                    ? "bg-[#FBF7E9] text-[#0E0E10] font-semibold border-[#EEDCA3]"
                    : "text-[#4A4A52] border-transparent hover:bg-[#F7F7F5] hover:text-[#0E0E10]"
                }`}>
                <Icon className={`w-4 h-4 flex-shrink-0 ${active ? "text-[#C9A227]" : "text-[#7A7A82]"}`} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="px-3 pb-4 pt-3 border-t border-[#E5E5E0] space-y-1 flex-shrink-0 bg-white">
          <Link href="/" onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-semibold text-[#0E0E10] bg-[#F7F7F5] border border-[#E5E5E0] hover:border-[#0E0E10] transition-colors no-underline">
            <Globe className="w-4 h-4 text-[#C9A227]" />
            <span>{t.admin.backToSite}</span>
          </Link>

          <Link href="/dashboard" onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium text-[#4A4A52] hover:text-[#0E0E10] hover:bg-[#F7F7F5] transition-colors no-underline">
            <ArrowLeft className="w-4 h-4 text-[#7A7A82]" />
            <span>{t.admin.returnToDashboard}</span>
          </Link>

          <div className="px-3 py-2">
            <div className="text-[13px] font-semibold text-[#0E0E10] truncate">{adminEmail}</div>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
              <span className="text-[11px] text-[#7A7A82] font-medium">{t.admin.administrator}</span>
            </div>
          </div>

          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium text-[#4A4A52] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer">
            <LogOut className="w-4 h-4" />
            <span>{t.dashboard.signOut}</span>
          </button>
        </div>
      </aside>

      {/* Main content panel */}
      <div className="flex-1 flex flex-col h-full min-w-0 relative z-10 bg-[#F7F7F5] text-[#0E0E10]">

        {/* Top Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-6 h-16 bg-white border-b border-[#E5E5E0] flex-shrink-0 z-40">
          
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="hm-btn hm-btn-secondary text-[12px] py-1.5 px-3"
            >
              <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{t.admin.backToSite}</span>
            </Link>
            <button
              onClick={() => setSpotlightOpen(true)}
              className="flex items-center gap-3 px-3.5 py-1.5 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0] text-[#7A7A82] hover:border-[#0E0E10] text-[13px] transition-all w-56 lg:w-72 justify-between cursor-pointer"
            >
              <div className="flex items-center gap-2 min-w-0">
                <Search className="w-4 h-4 text-[#C9A227] shrink-0" />
                <span className="truncate whitespace-nowrap">{t.admin.searchPlaceholder}</span>
              </div>
              <kbd className="px-1.5 py-0.5 bg-white border border-[#E5E5E0] text-[#4A4A52] rounded text-[10px] font-mono shrink-0 whitespace-nowrap">Ctrl K</kbd>
            </button>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector variant="default" />

            <div className="flex items-center gap-1.5 text-[12px] text-[#8F6F12] font-semibold bg-[#FBF7E9] px-3 py-1.5 rounded-lg border border-[#EEDCA3]">
              <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
              <span>{t.admin.systemLive}</span>
            </div>
            <div className="flex items-center gap-2.5 pl-3 border-l border-[#E5E5E0]">
              <div className="w-8 h-8 rounded-full bg-[#0E0E10] text-[#C9A227] font-bold text-[12px] flex items-center justify-center">
                {adminInitial}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-[13px] font-semibold text-[#0E0E10] leading-tight">{t.admin.administrator}</div>
                <div className="text-[11px] text-[#7A7A82] truncate max-w-[120px]">{adminEmail}</div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 min-w-0 h-full overflow-y-auto p-6 md:p-8 bg-[#F7F7F5]">
          {children}
        </main>
      </div>

      {/* Spotlight Command Modal */}
      {spotlightOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-start justify-center pt-20 p-4 animate-fade-in"
          onClick={() => setSpotlightOpen(false)}
        >
          <div
            className="bg-white border border-[#E5E5E0] rounded-2xl w-full max-w-xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-4 border-b border-[#EFEFEB] flex items-center gap-3">
              <Search className="w-4 h-4 text-[#C9A227]" />
              <input
                type="text"
                autoFocus
                value={spotlightQuery}
                onChange={(e) => handleSpotlightSearch(e.target.value)}
                placeholder="Search investor email, name, or page…"
                className="flex-1 bg-transparent text-[14px] text-[#0E0E10] focus:outline-none placeholder-[#7A7A82]"
              />
              <button onClick={() => setSpotlightOpen(false)} className="p-1 text-[#7A7A82] hover:text-[#0E0E10] rounded-lg hover:bg-[#F7F7F5]">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 space-y-1.5 max-h-80 overflow-y-auto">
              {!spotlightQuery ? (
                <div className="text-[13px] text-[#7A7A82] text-center py-6">Type to search investors, transactions…</div>
              ) : spotlightResults.length === 0 ? (
                <div className="text-[13px] text-[#7A7A82] text-center py-6">No results found.</div>
              ) : (
                spotlightResults.map((r, i) => (
                  <Link
                    key={i}
                    href={r.href}
                    onClick={() => setSpotlightOpen(false)}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-[#F7F7F5] border border-[#EFEFEB] transition-colors no-underline"
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-[#0E0E10]">{r.title}</div>
                      <div className="text-[12px] text-[#7A7A82] font-mono">{r.subtitle}</div>
                    </div>
                    <span className="hm-badge hm-badge-brand text-[10px]">{r.type}</span>
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
