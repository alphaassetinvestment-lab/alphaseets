"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard, ArrowDownRight, ArrowUpRight,
  History, Users, User, ShieldCheck, Key, ShieldAlert,
  LogOut, TrendingUp, Menu, X, Bell, Globe, MessageSquare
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
        { label: "Support",                    href: "/dashboard/support",      icon: MessageSquare },
      ],
    },
  ];

  const userInitial = (fullName || userEmail || "U").charAt(0).toUpperCase();

  return (
    <div className="h-screen overflow-hidden bg-[#F7F7F5] text-[#0E0E10] flex flex-col md:flex-row">

      {/* ── Mobile Top Bar (Clean White) ── */}
      <div className="md:hidden bg-white border-b border-[#E5E5E0] px-4 h-16 flex items-center justify-between flex-shrink-0 z-50 sticky top-0">
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="p-1.5 rounded-lg border border-[#E5E5E0] text-[#4A4A52] hover:text-[#0E0E10] hover:bg-[#F7F7F5] flex items-center gap-1 text-[11px] font-medium mr-1 transition-colors no-underline"
          >
            <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Site</span>
          </Link>
          <Link href="/dashboard" className="flex items-center gap-2 no-underline">
            <BrandMark size={28} />
            <span className="text-[17px] font-bold tracking-tight text-[#0E0E10]">
              Alpha<span className="font-normal text-[#8F6F12]">Assets</span>
            </span>
          </Link>
        </div>
        <div className="flex items-center gap-2">
          <LanguageSelector variant="compact" />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg border border-[#E5E5E0] text-[#0E0E10] hover:bg-[#F7F7F5] cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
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

      {/* ── Crisp White Sidebar ── */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#E5E5E0] flex flex-col flex-shrink-0 transition-transform duration-200 md:static md:translate-x-0 md:h-screen
        ${mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"}
      `}>
        {/* Brand Header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-[#E5E5E0] flex-shrink-0">
          <Link href="/dashboard" className="flex items-center gap-2.5 group no-underline">
            <BrandMark size={30} />
            <div>
              <div className="text-[16px] font-bold tracking-[-0.03em] text-[#0E0E10] leading-none">
                Alpha<span className="font-normal text-[#8F6F12]">Assets</span>
              </div>
              <div className="text-[10px] text-[#7A7A82] font-medium tracking-wide mt-0.5 flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227] inline-block" />
                Investor Portal
              </div>
            </div>
          </Link>
          <button onClick={() => setMobileOpen(false)} className="md:hidden p-1.5 text-[#7A7A82] hover:text-[#0E0E10] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto py-5 px-3 space-y-6">
          {navGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-1">
              <div className="text-[10px] font-mono font-semibold text-[#7A7A82] uppercase tracking-wider px-3 mb-2">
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
                    className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors no-underline border ${
                      isActive
                        ? "bg-[#FBF7E9] text-[#0E0E10] font-semibold border-[#EEDCA3]"
                        : "text-[#4A4A52] border-transparent hover:bg-[#F7F7F5] hover:text-[#0E0E10]"
                    }`}
                  >
                    <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? "text-[#C9A227]" : "text-[#7A7A82]"}`} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>

        {/* Sidebar Footer */}
        <div className="border-t border-[#E5E5E0] p-3 space-y-1.5 flex-shrink-0 bg-white">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-semibold text-[#0E0E10] bg-[#F7F7F5] border border-[#E5E5E0] hover:border-[#0E0E10] transition-colors no-underline"
          >
            <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>{t.nav.backToSite}</span>
          </Link>

          {isAdmin && (
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-semibold text-white bg-[#0E0E10] hover:bg-[#232329] transition-colors no-underline"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{t.dashboard.adminPortal}</span>
            </Link>
          )}

          <div className="px-3 py-1.5">
            <div className="text-[13px] font-semibold text-[#0E0E10] truncate">{fullName || "Investor"}</div>
            <div className="text-[11px] text-[#7A7A82] truncate font-mono">{userEmail}</div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-[12px] font-medium text-[#4A4A52] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{t.dashboard.signOut}</span>
          </button>
        </div>
      </aside>

      {/* ── Main Panel (Soft Pearl Workspace) ── */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#F7F7F5] text-[#0E0E10]">

        {/* Desktop Header */}
        <header className="hidden md:flex items-center justify-between px-8 h-16 bg-white border-b border-[#E5E5E0] flex-shrink-0 z-40">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-[12px] font-semibold text-[#4A4A52] hover:text-[#0E0E10] transition-colors no-underline"
            >
              <Globe className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>{t.nav.backToSite}</span>
            </Link>
            <span className="text-[#D4D4CE]">/</span>
            <div className="flex items-center gap-1.5 text-[12px] font-semibold text-[#8F6F12] bg-[#FBF7E9] px-3 py-1 rounded-full border border-[#EEDCA3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C9A227]" />
              <span>{t.dashboard.investorWorkspace}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSelector variant="default" />

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={handleMarkNotificationsRead}
                className="relative p-2 rounded-lg border border-[#E5E5E0] bg-white text-[#0E0E10] hover:border-[#0E0E10] transition-colors cursor-pointer"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#C9A227] text-white text-[9px] font-bold rounded-full flex items-center justify-center border-2 border-white">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-[calc(100vw-2rem)] sm:w-80 bg-white border border-[#E5E5E0] rounded-xl shadow-xl p-3 z-50 space-y-2">
                  <div className="flex items-center justify-between pb-2 border-b border-[#EFEFEB]">
                    <span className="text-[13px] font-bold text-[#0E0E10]">Notifications</span>
                    <span className="text-[11px] text-[#8F6F12] hover:underline font-semibold cursor-pointer">Mark all read</span>
                  </div>
                  <div className="space-y-1.5 max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="text-[13px] text-[#7A7A82] py-4 text-center">No notifications yet.</div>
                    ) : (
                      notifications.map((n: any) => (
                        <div key={n.id} className="p-2.5 rounded-lg bg-[#F7F7F5] border border-[#E5E5E0]">
                          <div className="text-[13px] font-semibold text-[#0E0E10]">{n.title}</div>
                          <div className="text-[12px] text-[#4A4A52] mt-0.5 leading-snug">{n.message}</div>
                          <div className="text-[10px] text-[#7A7A82] mt-1 text-right font-mono">{new Date(n.created_at).toLocaleTimeString()}</div>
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
              className="flex items-center gap-2.5 pl-3 border-l border-[#E5E5E0] hover:opacity-85 transition-opacity no-underline"
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="Profile" className="w-8 h-8 rounded-full object-cover border border-[#E5E5E0]" />
              ) : (
                <div className="w-8 h-8 rounded-full bg-[#0E0E10] text-[#C9A227] font-bold text-[12px] flex items-center justify-center">
                  {userInitial}
                </div>
              )}
              <div className="hidden lg:block text-left">
                <div className="text-[13px] font-semibold text-[#0E0E10] leading-none truncate max-w-[120px]">{fullName || "Investor"}</div>
                <div className="text-[11px] text-[#7A7A82] mt-0.5 truncate max-w-[120px] font-mono">{userEmail}</div>
              </div>
            </Link>
          </div>
        </header>

        {isImpersonating && (
          <div className="bg-[#FBF7E9] border-b border-[#EEDCA3] px-4 py-2.5 sm:px-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#0E0E10] flex-shrink-0 z-30">
            <div className="flex items-center gap-2 font-medium">
              <span className="w-2 h-2 rounded-full bg-[#C9A227]" />
              <span>
                <strong>Admin Impersonation Mode:</strong> Viewing as <strong>{fullName || "Investor"}</strong> ({userEmail})
              </span>
            </div>
            <button
              type="button"
              onClick={exitImpersonation}
              className="px-3 py-1 bg-[#0E0E10] hover:bg-[#232329] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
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
