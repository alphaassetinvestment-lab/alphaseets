"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { BrandMark } from "@/components/common/BrandMark";
import {
  Lock, Mail, ArrowRight, AlertCircle, Loader2,
  Eye, EyeOff, ShieldCheck, TrendingUp, Zap
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email,    setEmail]    = useState("");
  const [password, setPassword] = useState("");
  const [showPw,   setShowPw]   = useState(false);
  const [loading,  setLoading]  = useState(false);
  const [error,    setError]    = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error: authError } = await createClient().auth.signInWithPassword({ email, password });
    if (authError) {
      setError(authError.message);
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen flex bg-[#0A0A0C] text-[#F5F2EA]">

      {/* ── Left Brand Showcase Panel ── */}
      <div className="hidden lg:flex w-[44%] bg-gradient-to-b from-[#14110B] via-[#0D0D11] to-[#060608] border-r border-[#25252E] text-[#F5F2EA] flex-col justify-between p-12 relative overflow-hidden">
        
        <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D4AF37]/12 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#B89225]/10 blur-3xl pointer-events-none" />

        {/* Brand Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <Link href="/" className="flex items-center gap-3 text-[#F5F2EA] no-underline group">
            <BrandMark size={38} className="group-hover:scale-105 transition-transform" />
            <span className="whitespace-nowrap text-[23px] font-bold tracking-[-0.04em]">
              Alpha<span className="font-light text-[#D4AF37]">Assets</span>
            </span>
          </Link>
        </div>

        {/* Center Pitch */}
        <div className="relative z-10 space-y-8 my-auto py-12">
          <div>
            <p className="hm-section-label mb-4">
              <span>Private Investor Portal</span>
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold leading-[1.1] tracking-[-0.03em] text-[#F5F2EA]">
              Autonomous wealth.<br />
              Settled in real-time.<br />
              <span className="font-serif italic font-semibold hm-gradient-text">Protected 24/7.</span>
            </h2>
            <p className="text-[#A8A49B] text-sm mt-4 leading-relaxed font-normal max-w-md">
              Log in to manage your crypto portfolio, monitor Plan A &amp; B yields, disburse instant payouts, and review sovereign trust escrow guarantees.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            {[
              { icon: TrendingUp,  label: "Automated daily ROI compounding & yield telemetry" },
              { icon: ShieldCheck, label: "Smart contract audited & cold storage segregated" },
              { icon: Zap,         label: "Instant ATFC, BTC, ETH & multi-chain transfers" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[8px] bg-[#D4AF37]/12 border border-[#D4AF37]/25 flex items-center justify-center flex-shrink-0 text-[#F2D06B]">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-sm text-[#D6D2C9]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Trust Badge */}
        <div className="relative z-10 pt-6 border-t border-[#25252E] flex items-center justify-between text-xs text-[#A8A49B]">
          <span className="inline-flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
            AI Sovereign Engine Online
          </span>
          <span className="font-mono text-[11px] text-[#D4AF37]">v3.2 Audited</span>
        </div>
      </div>

      {/* ── Right Form Container ── */}
      <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12">
        <div className="w-full max-w-[400px]">

          {/* Mobile brand header */}
          <Link href="/" className="flex items-center gap-2.5 mb-8 lg:hidden no-underline">
            <BrandMark size={34} />
            <span className="text-[20px] font-bold tracking-tight text-[#F5F2EA]">
              Alpha<span className="font-light text-[#D4AF37]">Assets</span>
            </span>
          </Link>

          <div className="mb-7">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#F5F2EA] tracking-tight">
              Sign in to account
            </h1>
            <p className="text-[#A8A49B] text-sm mt-1.5 font-normal">
              Enter your investor credentials to access your private vault
            </p>
          </div>

          {error && (
            <div className="mb-5 bg-red-500/10 border border-red-500/30 rounded-[10px] p-3.5 flex items-start gap-2.5 text-red-400 text-xs font-normal">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F6C65] pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="investor@example.com"
                  className="w-full h-11 pl-10 pr-3.5 rounded-[10px] border border-[#25252E] bg-[#111115] text-[#F5F2EA] text-sm placeholder:text-[#6F6C65] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40 transition-colors"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider">
                  Password
                </label>
                <Link href="/faq" className="text-xs text-[#A8A49B] hover:text-[#F2D06B] font-medium no-underline">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6F6C65] pointer-events-none" />
                <input
                  id="password"
                  type={showPw ? "text" : "password"}
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-11 pl-10 pr-10 rounded-[10px] border border-[#25252E] bg-[#111115] text-[#F5F2EA] text-sm placeholder:text-[#6F6C65] focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37]/40 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6F6C65] hover:text-[#D4AF37] cursor-pointer"
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full min-h-[46px] rounded-[10px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-sm font-bold flex items-center justify-center gap-2 shadow-[0_6px_24px_rgba(212,175,55,0.28)] active:scale-[0.99] transition-all cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing in…</span>
                </>
              ) : (
                <>
                  <span>Sign In to Account</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          {/* Create Account Link */}
          <div className="mt-8 pt-6 border-t border-[#25252E] text-center">
            <p className="text-sm text-[#A8A49B] font-normal">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-bold text-[#F2D06B] hover:underline transition-colors no-underline">
                Create an account <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
