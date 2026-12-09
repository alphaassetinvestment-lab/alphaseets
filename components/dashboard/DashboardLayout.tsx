"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, ArrowDownRight, ArrowUpRight,
  History, Users, User, ShieldCheck, Key, ShieldAlert,
  LogOut, TrendingUp, Menu, X, Bell, Globe
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import LanguageSelector from "@/components/common/LanguageSelector";
import { BrandMark } from "@/components/common/BrandMark";
import { getActiveUser, exitImpersonation } from "@/lib/auth/activeUser";

interface DashboardLayoutProps {
  children: React.ReactNode;
  userEmail?: string;
}

export default function DashboardLayout({ children, userEmail: initialEmail }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { t } = useLanguage();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isImpersonating, setIsImpersonating] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [userEmail, setUserEmail] = useState(initialEmail || "");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [notifications, setNotifications] = useState<any[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const fetchUserData = async () => {
      const supabase = createClient();
      const activeUser = await getActiveUser(supabase);
      if (activeUser) {
        setUserEmail(activeUser.email);
        setFullName(activeUser.full_name);
        setAvatarUrl(activeUser.avatar_url || "");
        setIsImpersonating(activeUser.isImpersonating);

        const adminUser = activeUser.adminUser;
        const metaRole = adminUser?.user_metadata?.role as string | undefined;
        if (metaRole === "admin") {
          setIsAdmin(true);
        } else {
          const { data: adminProfile } = await supabase
            .from("profiles")
            .select("role")
            .eq("id", adminUser.id)
            .single();
          if (adminProfile?.role === "admin") {
            setIsAdmin(true);
          }
        }

        const { data: notifs } = await supabase
          .from("notifications")
          .select("*")
          .eq("user_id", activeUser.id)
          .order("created_at", { ascending: false })
          .limit(10);

        if (notifs) {
          setNotifications(notifs);
          setUnreadCount(notifs.filter((n: any) => !n.is_read).length);
        }
      }
    };
    fetchUserData();
  }, [initialEmail]);

  const handleMarkNotificationsRead = async () => {
    setNotifOpen(!notifOpen);
    if (!notifOpen && unreadCount > 0) {
      setUnreadCount(0);
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        await supabase.from("notifications").update({ is_read: true }).eq("user_id", user.id);
      }
    }
  };

  const handleLogout = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/login");
  };

  const navGroups = [
    {
      group: "Portfolio",
      items: [
        { label: t.dashboard.overview,         href: "/dashboard",              icon: LayoutDashboard },
        { label: t.dashboard.investments,      href: "/dashboard/investments",  icon: TrendingUp },
        { label: t.dashboard.transactions,     href: "/dashboard/transactions", icon: History },
      ],
    },
    {
      group: "Transfers",
      items: [
        { label: t.dashboard.depositFunds,     href: "/dashboard/deposit",      icon: ArrowDownRight },
        { label: t.dashboard.withdrawFunds,    href: "/dashboard/withdraw",     icon: ArrowUpRight },
      ],
    },
    {
      group: "Account & Security",
      items: [
        { label: t.dashboard.accountSettings,  href: "/dashboard/profile",      icon: User },
        { label: t.dashboard.kycVerification,  href: "/dashboard/kyc",          icon: ShieldCheck },
        { label: t.dashboard.twoFactor,        href: "/dashboard/two-factor",   icon: Key },
        { label: t.dashboard.referrals,        href: "/dashboard/referral",     icon: Users },
      ],
    },
  ];

  const userInitial = (fullName || userEmail || "U").charAt(0).toUpperCase();

  return (
    <div className="h-screen overflow-hidden bg-[#0A0A0C] text-[#F5F2EA] flex flex-col md:flex-row">

      {/* ── Mobile Top Bar ── */}
      <div className="md:hidden bg-[#0D0D11] border-b border-[#25252E] px-4 h-16 flex items-center justify-between flex-shrink-0 z-50 sticky top-0">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="p-1.5 rounded-[8px] border border-[#25252E] text-[#A8A49B] hover:text-[#F2D06B] hover:border-[#D4AF37]/40 flex items-center gap-1 text-[11px] font-medium mr-1 transition-colors no-underline"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Site</span>
          </Link>
          <Link href="/dashboard" className="flex items-center gap-2 no-underline">
            <BrandMark size={30} />
            <span className="text-[17px] font-bold tracking-tight text-[#F5F2EA]">
              Alpha<span className="font-light text-[#D4AF37]">Assets</span>
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector variant="compact" />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-[8px] border border-[#D4AF37]/30 text-[#F2D06B] hover:bg-[#16161C] cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* ── Sidebar ── */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-[#0D0D11] border-r border-[#25252E] flex flex-col flex-shrink-0 transition-transform duration-200 md:static md:translate-x-0 md:h-screen
        ${mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
      `}>
        {/* Brand Header */}
        <div className="h-20 px-5 flex items-center justify-between border-b border-[#25252E] flex-shrink-0 bg-[#0D0D11]">
          <Link href="/dashboard" className="flex items-center gap-2.5 group no-underline">
            <BrandMark size={35} className="group-hover:scale-105 transition-transform" />
            <div>
              <div className="text-[17px] font-bold tracking-[-0.03em] text-[#F5F2EA] leading-none">
                Alpha<span className="font-light text-[#D4AF37]">Assets</span>
              </div>
              <div className="text-[10px] text-[#A8A49B] font-medium tracking-wide mt-1 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] inline-block animate-pulse" />
                Private Vault Rails
              </div>
            </div>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-1.5 text-[#A8A49B] hover:text-[#F5F2EA] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-5">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="text-[10px] font-mono font-bold text-[#6F6C65] uppercase tracking-wider px-3 mb-1.5">
                {group.group}
              </div>
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center gap-2.5 px-3 py-2.5 rounded-[10px] text-[13.5px] font-medium transition-all no-underline border ${
                      isActive
                        ? "bg-[#D4AF37]/14 text-[#F2D06B] font-bold border-[#D4AF37]/30 shadow-[0_0_18px_rgba(212,175,55,0.08)]"
                        : "text-[#A8A49B] border-transparent hover:bg-[#16161C] hover:text-[#F5F2EA]"
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-[#D4AF37]" : "text-[#6F6C65]"}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#25252E] p-3 space-y-1.5 flex-shrink-0 bg-[#0D0D11]">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[12px] font-semibold text-[#F5F2EA] bg-[#141419] border border-[#25252E] hover:border-[#D4AF37]/40 transition-all no-underline"
          >
            <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.nav.backToSite}</span>
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-[8px] text-[12px] font-bold text-[#0A0A0C] bg-gradient-to-r from-[#E5C158] to-[#D4AF37] hover:brightness-110 transition-all no-underline"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{t.dashboard.adminPortal}</span>
            </Link>
          )}

          <div className="px-3 py-1.5">
            <div className="text-[13px] font-bold text-[#F5F2EA] truncate">{fullName || "Investor"}</div>
            <div className="text-[11px] text-[#6F6C65] truncate font-mono">{userEmail}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-[8px] text-[12px] font-medium text-[#A8A49B] hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.dashboard.signOut}</span>
          </button>
        </div>
      </aside>

      {/* ── Main Panel ── */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#0A0A0C]">

        {/* Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-8 h-20 bg-[#0D0D11]/90 backdrop-blur-md border-b border-[#25252E] flex-shrink-0 z-40">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-[#A8A49B] hover:text-[#F2D06B] transition-colors no-underline"
            >
              <Globe className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.nav.backToSite}</span>
            </Link>
            <span className="text-[#3A3A46]">/</span>
            <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#F2D06B] bg-[#D4AF37]/10 px-3 py-1 rounded-full border border-[#D4AF37]/30">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span>{t.dashboard.investorWorkspace}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector variant="default" />

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={handleMarkNotificationsRead}
                className="relative p-2 rounded-[8px] border border-[#25252E] bg-[#141419] text-[#F5F2EA] hover:border-[#D4AF37]/45 transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4 text-[#D4AF37]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-[#0A0A0C] text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-[#0D0D11]">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-[#111115] border border-[#D4AF37]/30 rounded-[12px] shadow-2xl p-3 z-50 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-[#25252E]">
                    <span className="text-[13px] font-bold text-[#F5F2EA]">Notifications</span>
                    <span className="text-[11px] text-[#D4AF37] hover:underline font-semibold cursor-pointer">Mark all read</span>
                  </div>
                  <div className="space-y-1.5 max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-[13px] text-[#6F6C65] py-4 text-center">No notifications yet.</div>
                    ) : (
                      notifications.map((n: any) => (
                        <div key={n.id} className="p-2.5 rounded-[8px] bg-[#0D0D11] border border-[#25252E]">
                          <div className="text-[13px] font-semibold text-[#F5F2EA]">{n.title}</div>
                          <div className="text-[12px] text-[#A8A49B] mt-0.5 leading-snug">{n.message}</div>
                          <div className="text-[10px] text-[#6F6C65] mt-1 text-right font-mono">{new Date(n.created_at).toLocaleTimeString()}</div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile Avatar */}
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 pl-3 border-l border-[#25252E] hover:opacity-90 transition-opacity no-underline"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-[#D4AF37]/40" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#E5C158] to-[#B89225] text-[#0A0A0C] font-bold text-[12px] flex items-center justify-center shadow-xs">
                  {userInitial}
                </div>
              )}
              <div className="hidden lg:block text-left">
                <div className="text-[13px] font-bold text-[#F5F2EA] leading-none truncate max-w-[120px]">{fullName || "Investor"}</div>
                <div className="text-[11px] text-[#6F6C65] mt-0.5 truncate max-w-[120px] font-mono">{userEmail}</div>
              </div>
            </Link>
          </div>
        </header>

        {isImpersonating && (
          <div className="bg-[#D4AF37]/15 border-b border-[#D4AF37]/30 px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#F2D06B] flex-shrink-0 z-30">
            <div className="flex items-center gap-2 font-medium">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F2D06B] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#D4AF37]"></span>
              </span>
              <span>
                <strong>Admin Impersonation Mode:</strong> Viewing as <strong>{fullName || "Investor"}</strong> ({userEmail})
              </span>
            </div>
            <button
              type="button"
              onClick={exitImpersonation}
              className="px-3 py-1 bg-[#D4AF37] hover:bg-[#F2D06B] text-[#0A0A0C] rounded-[7px] text-xs font-bold transition-all cursor-pointer whitespace-nowrap"
            >
              Exit to Admin
            </button>
          </div>
        )}

        <main className="flex-1 min-w-0 overflow-y-auto p-5 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
