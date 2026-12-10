"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import CryptoPortfolioOverview from "@/components/dashboard/CryptoPortfolioOverview";
import CryptoAssetCards, { CryptoAssetItem } from "@/components/dashboard/CryptoAssetCards";
import CryptoHoldingsTable from "@/components/dashboard/CryptoHoldingsTable";
import CryptoDepositModal from "@/components/dashboard/CryptoDepositModal";
import CryptoWithdrawModal from "@/components/dashboard/CryptoWithdrawModal";
import FundCryptoModal from "@/components/dashboard/FundCryptoModal";
import DashboardInvestmentPlans, { DashboardPlanItem } from "@/components/dashboard/DashboardInvestmentPlans";
import NewInvestmentModal from "@/components/dashboard/NewInvestmentModal";
import { Copy, Check, Sparkles, RefreshCw } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { resolveUserCryptoBalances } from "@/lib/cryptoBalances";

interface UserProfile {
  id: string;
  email?: string;
  full_name?: string;
  deposit_wallet: number;
  interest_wallet: number;
  referral_code: string;
  role?: string;
}

const DEFAULT_SUPPORTED_CRYPTO: CryptoAssetItem[] = [
  {
    symbol: "USDT",
    name: "Tether USD",
    network: "TRC-20",
    balance: 0,
    priceUsd: 1.0,
    change24h: 0.01,
    requiresTag: false,
    walletAddress: "T9yD14Nj9j7x8kL2m1n0PqRsTuVwXyZ3aB",
  },
  {
    symbol: "BTC",
    name: "Bitcoin",
    network: "Bitcoin Network",
    balance: 0,
    priceUsd: 67850.0,
    change24h: 1.85,
    requiresTag: false,
    walletAddress: "bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh",
  },
  {
    symbol: "ETH",
    name: "Ethereum",
    network: "ERC-20",
    balance: 0,
    priceUsd: 3480.0,
    change24h: 2.15,
    requiresTag: false,
    walletAddress: "0x71C83d3b7da5F23e098a5F38A88950d81745Fe1e",
  },
  {
    symbol: "SOL",
    name: "Solana",
    network: "Solana Mainnet",
    balance: 0,
    priceUsd: 154.5,
    change24h: 4.65,
    requiresTag: false,
    walletAddress: "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
  },
  {
    symbol: "XRP",
    name: "Ripple",
    network: "XRPL (Ripple Ledger)",
    balance: 0,
    priceUsd: 0.584,
    change24h: 3.42,
    requiresTag: true,
    walletAddress: "rEb8TK3gBgk5auZkwc6sHnwrGVJH8DuaLh",
    tagValue: "583921",
  },
];

export default function DashboardPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [cryptoAssets, setCryptoAssets] = useState<CryptoAssetItem[]>(DEFAULT_SUPPORTED_CRYPTO);
  const [totalWithdrawnSum, setTotalWithdrawnSum] = useState(0);
  const [copiedRef, setCopiedRef] = useState(false);
  const [loading, setLoading] = useState(true);

  // Modals state
  const [isDepositOpen, setIsDepositOpen] = useState(false);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [isFundOpen, setIsFundOpen] = useState(false);
  const [isInvestOpen, setIsInvestOpen] = useState(false);
  const [selectedPlanId, setSelectedPlanId] = useState<string | undefined>(undefined);
  const [investmentPlans, setInvestmentPlans] = useState<DashboardPlanItem[]>([]);
  const [modalPreselectedSymbol, setModalPreselectedSymbol] = useState<string>("USDT");
  const [modalPreselectedFundSymbol, setModalPreselectedFundSymbol] = useState<string>("USDT");

  const fetchDashboardData = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      setLoading(false);
      return;
    }

    const impersonatedId = typeof window !== "undefined" ? sessionStorage.getItem("impersonate_user_id") : null;
    const targetUserId = impersonatedId || user.id;

    // Fetch user profile, withdrawals, gateways, deposits, and active investment plans in parallel
    const [profileRes, withdrawRes, balancesRes, currenciesRes, gatewaysRes, depositsRes, plansRes] = await Promise.all([
      supabase.from("profiles").select("*").eq("id", targetUserId).single(),
      supabase.from("withdrawals").select("net_amount, method_name, account_details, status").eq("user_id", targetUserId),
      supabase.from("user_crypto_balances").select("*").eq("user_id", targetUserId),
      supabase.from("crypto_currencies").select("*").eq("is_active", true).order("sort_order", { ascending: true }),
      supabase.from("gateways").select("*").eq("status", true),
      supabase.from("deposits").select("*").eq("user_id", targetUserId).eq("status", "approved"),
      supabase.from("investment_plans").select("*").eq("is_active", true).order("min_amount", { ascending: true }),
    ]);

    // Populate live investment plans (with API fallback)
    let rawPlans = plansRes.data;
    if (!rawPlans || rawPlans.length === 0) {
      try {
        const apiPlansRes = await fetch("/api/admin/plans");
        const apiPlansJson = await apiPlansRes.json();
        if (apiPlansJson?.success && Array.isArray(apiPlansJson.data)) {
          rawPlans = apiPlansJson.data.filter((p: any) => p.is_active !== false);
        }
      } catch {}
    }
    if (rawPlans && rawPlans.length > 0) {
      setInvestmentPlans(
        rawPlans.map((p: any) => ({
          id: p.id,
          name: p.name,
          badge: p.badge,
          description: p.description,
          min_amount: Number(p.min_amount || 0),
          max_amount: Number(p.max_amount || 0),
          interest_rate: Number(p.roi_percentage || 0),
          payout_interval_hours: Number(p.payout_interval_hours || 168),
          return_type: Number(p.payout_interval_hours || 168) === 24 ? "daily" : "weekly",
          repeat_time: Number(p.total_payout_periods || 8),
          capital_back: p.capital_back ?? true,
        }))
      );
    }

    // Fetch live prices from our API route
    let livePrices: Record<string, { usd: number; change24h: number }> = {};
    try {
      const priceRes = await fetch("/api/crypto/prices");
      if (priceRes.ok) {
        const priceData = await priceRes.json();
        if (priceData.prices) livePrices = priceData.prices;
      }
    } catch (err) {
      console.warn("Could not fetch live crypto prices:", err);
    }

    // Set Profile
    if (profileRes.data) {
      setProfile({
        id: profileRes.data.id,
        email: profileRes.data.email || (typeof window !== "undefined" ? sessionStorage.getItem("impersonate_user_email") : "") || user.email,
        full_name: profileRes.data.full_name || (impersonatedId ? "Investor" : user.user_metadata?.full_name) || "Investor",
        deposit_wallet: Number(profileRes.data.deposit_wallet || 0),
        interest_wallet: Number(profileRes.data.interest_wallet || 0),
        referral_code: profileRes.data.referral_code || "REF-789",
        role: profileRes.data.role || "user",
      });
    }

    // Set Withdrawn sum
    if (withdrawRes.data) {
      const sum = withdrawRes.data
        .filter((w: any) => w.status === "approved")
        .reduce((acc: number, curr: any) => acc + Number(curr.net_amount || 0), 0);
      setTotalWithdrawnSum(sum);
    }

    // Map real addresses from gateways configured in database
    const gatewayAddressMap = new Map<string, string>();
    if (gatewaysRes.data) {
      gatewaysRes.data.forEach((g: any) => {
        const code = String(g.code || "").toLowerCase();
        const name = String(g.name || "").toLowerCase();
        if (code.includes("atfc") || name.includes("american trust")) gatewayAddressMap.set("ATFC", g.wallet_address);
        if (code.includes("xrp") || name.includes("xrp")) gatewayAddressMap.set("XRP", g.wallet_address);
        if (code.includes("bitcoin") || code.includes("btc") || name.includes("bitcoin")) gatewayAddressMap.set("BTC", g.wallet_address);
        if (code.includes("ethereum") || code.includes("eth") || name.includes("ethereum")) gatewayAddressMap.set("ETH", g.wallet_address);
        if (code.includes("usdt") || name.includes("usdt")) gatewayAddressMap.set("USDT", g.wallet_address);
        if (code.includes("solana") || code.includes("sol") || name.includes("solana")) gatewayAddressMap.set("SOL", g.wallet_address);
      });
    }

    // Resolve user crypto balances cleanly without double-counting
    const userBalancesMap = resolveUserCryptoBalances({
      profileDepositWallet: Number(profileRes.data?.deposit_wallet || 0),
      profileInterestWallet: Number(profileRes.data?.interest_wallet || 0),
      cryptoBalances: balancesRes.data,
      approvedDeposits: depositsRes.data,
      livePrices,
    });

    // Merge currencies, user balances, and live prices (excluding legacy ATFC)
    const dbCurrencies =
      currenciesRes.data && currenciesRes.data.length > 0
        ? currenciesRes.data.filter((c: any) => String(c.symbol || "").toUpperCase() !== "ATFC")
        : null;

    const baseList = dbCurrencies && dbCurrencies.length > 0
      ? dbCurrencies.map((c: any) => ({
          symbol: c.symbol,
          name: c.name,
          network: c.network,
          balance: userBalancesMap.get(c.symbol.toUpperCase()) || 0,
          priceUsd: livePrices[c.symbol]?.usd || (c.symbol === "USDT" ? 1.0 : 0),
          change24h: livePrices[c.symbol]?.change24h || 0,
          requiresTag: c.requires_tag ?? (c.symbol === "XRP"),
          walletAddress: gatewayAddressMap.get(c.symbol) || c.wallet_address || undefined,
          tagValue: c.tag_value || (c.symbol === "XRP" ? "583921" : undefined),
        }))
      : DEFAULT_SUPPORTED_CRYPTO.map((item) => ({
          ...item,
          balance: userBalancesMap.get(item.symbol) || 0,
          walletAddress: gatewayAddressMap.get(item.symbol) || item.walletAddress,
          priceUsd: livePrices[item.symbol]?.usd ?? item.priceUsd,
          change24h: livePrices[item.symbol]?.change24h ?? item.change24h,
        }));

    setCryptoAssets(baseList);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData]);

  // Total Crypto Assets Valuation in USD
  const cryptoTotalUsd = useMemo(() => {
    return cryptoAssets.reduce((acc, curr) => acc + (curr.balance * (curr.priceUsd || 0)), 0);
  }, [cryptoAssets]);

  // Total Portfolio Net Worth calculation (Sum of all crypto coin holdings in USD)
  const totalUsdValue = useMemo(() => {
    return cryptoAssets.reduce((acc, curr) => acc + (curr.balance * (curr.priceUsd || 0)), 0);
  }, [cryptoAssets]);

  // Top asset determination
  const topAsset = useMemo(() => {
    let top = cryptoAssets[0];
    let maxVal = 0;
    cryptoAssets.forEach((a) => {
      const val = a.balance * (a.priceUsd || 0);
      if (val > maxVal) {
        maxVal = val;
        top = a;
      }
    });
    return top;
  }, [cryptoAssets]);

  const handleOpenDeposit = (symbol?: string) => {
    setModalPreselectedSymbol(symbol || "USDT");
    setIsDepositOpen(true);
  };

  const handleOpenWithdraw = (symbol?: string) => {
    setModalPreselectedSymbol(symbol || "USDT");
    setIsWithdrawOpen(true);
  };

  const handleOpenFund = (symbol?: string) => {
    setModalPreselectedFundSymbol(symbol || "USDT");
    setIsFundOpen(true);
  };

  const referralLink = typeof window !== "undefined"
    ? `${window.location.origin}/register?ref=${profile?.referral_code || "ALPHA789"}`
    : `https://alpha-assets.com/register?ref=${profile?.referral_code || "ALPHA789"}`;

  const copyReferral = () => {
    navigator.clipboard.writeText(referralLink);
    setCopiedRef(true);
    setTimeout(() => setCopiedRef(false), 2000);
  };

  return (
    <DashboardLayout userEmail={profile?.email}>
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Clean Minimal Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#E7E5DF]">
          <div>
            <p className="text-xs text-[#71717A] font-medium">
              Welcome back, {profile?.full_name || "Investor"}
            </p>
            <h1 className="text-2xl font-bold text-[#0B0B0D] tracking-tight mt-0.5">
              Portfolio Overview
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="h-9 px-3.5 rounded-lg bg-white border border-[#E7E5DF] flex items-center gap-2.5 text-xs">
              <span className="text-[#71717A]">Ref</span>
              <span className="font-mono font-semibold text-[#94741C]">
                {profile?.referral_code || "ALPHA789"}
              </span>
              <button
                onClick={copyReferral}
                className="text-[#52525B] hover:text-[#0B0B0D] transition-colors cursor-pointer"
                title="Copy Referral Link"
              >
                {copiedRef ? <Check className="w-3.5 h-3.5 text-[#94741C]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>

            <button
              onClick={() => fetchDashboardData()}
              className="h-9 px-3.5 rounded-lg bg-white hover:bg-[#FAF9F6] border border-[#E7E5DF] text-[#0B0B0D] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Refresh Balances"
            >
              <RefreshCw className="w-3.5 h-3.5 text-[#94741C]" />
              <span>Refresh</span>
            </button>
          </div>
        </div>

        {/* 1. Hero Portfolio Overview Card (Total Net Worth, Active Coin Holdings, Quick Actions) */}
        <CryptoPortfolioOverview
          totalUsdValue={totalUsdValue}
          totalWithdrawnUsd={totalWithdrawnSum}
          activeCurrenciesCount={cryptoAssets.length}
          assets={cryptoAssets}
          onOpenDeposit={handleOpenDeposit}
          onOpenWithdraw={handleOpenWithdraw}
          onViewHistory={() => router.push("/dashboard/transactions")}
        />

        {/* 2. Dedicated Crypto Custody Accounts Grid */}
        <CryptoAssetCards
          assets={cryptoAssets}
          onDeposit={handleOpenDeposit}
          onWithdraw={handleOpenWithdraw}
        />

        {/* 3. Live Investment Plans Grid */}
        <DashboardInvestmentPlans
          plans={investmentPlans}
          onSelectPlan={(planId) => {
            setSelectedPlanId(planId);
            setIsInvestOpen(true);
          }}
        />

        {/* New Investment Modal */}
        <NewInvestmentModal
          isOpen={isInvestOpen}
          depositBalance={profile?.deposit_wallet || 0}
          interestBalance={profile?.interest_wallet || 0}
          plans={investmentPlans}
          initialPlanId={selectedPlanId}
          onClose={() => setIsInvestOpen(false)}
          onSuccess={fetchDashboardData}
        />

        {/* 4. Fund Crypto from Platform Wallet Modal */}
        <FundCryptoModal
          isOpen={isFundOpen}
          depositBalance={profile?.deposit_wallet || 0}
          assets={cryptoAssets}
          preSelectedSymbol={modalPreselectedFundSymbol}
          onClose={() => setIsFundOpen(false)}
          onSuccess={fetchDashboardData}
          onOpenDeposit={() => handleOpenDeposit()}
        />

        {/* 6. Multi-Crypto Deposit Modal */}
        <CryptoDepositModal
          isOpen={isDepositOpen}
          assets={cryptoAssets}
          preSelectedSymbol={modalPreselectedSymbol}
          onClose={() => setIsDepositOpen(false)}
          onSuccess={fetchDashboardData}
        />

        {/* 7. Crypto Withdrawal Modal */}
        <CryptoWithdrawModal
          isOpen={isWithdrawOpen}
          assets={cryptoAssets}
          preSelectedSymbol={modalPreselectedSymbol}
          onClose={() => setIsWithdrawOpen(false)}
          onSuccess={fetchDashboardData}
        />

      </div>
    </DashboardLayout>
  );
}
