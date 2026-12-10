/**
 * Calculates accurate cryptocurrency balances for a user based on
 * explicit crypto balance records, approved deposits, and profile wallet funds.
 * Maps unallocated fiat/legacy ATFC credits cleanly to USDT without double-counting.
 */

export interface BalanceResolutionParams {
  profileDepositWallet: number;
  profileInterestWallet?: number;
  cryptoBalances?: Array<{ symbol: string; balance: number | string }> | null;
  approvedDeposits?: Array<{
    gateway_name?: string | null;
    crypto_symbol?: string | null;
    crypto_amount?: number | string | null;
    amount?: number | string | null;
    final_amount?: number | string | null;
    status?: string | null;
  }> | null;
  livePrices?: Record<string, { usd: number; change24h?: number }>;
}

function getFallbackPrice(sym: string, livePrices: Record<string, { usd: number; change24h?: number }>): number {
  if (livePrices[sym]?.usd) return livePrices[sym].usd;
  switch (sym) {
    case "BTC": return 67850;
    case "ETH": return 3480;
    case "SOL": return 154.5;
    case "XRP": return 0.584;
    default: return 1.0;
  }
}

export function resolveUserCryptoBalances({
  profileDepositWallet = 0,
  profileInterestWallet = 0,
  cryptoBalances,
  approvedDeposits,
  livePrices = {},
}: BalanceResolutionParams): Map<string, number> {
  const userBalancesMap = new Map<string, number>();

  // 1. Load explicit user_crypto_balances (folding any legacy ATFC into USDT)
  let hasExplicit = false;
  let explicitTotalUsd = 0;

  if (cryptoBalances && cryptoBalances.length > 0) {
    cryptoBalances.forEach((b) => {
      const bal = Number(b.balance || 0);
      const rawSym = String(b.symbol || "").toUpperCase();
      const sym = rawSym === "ATFC" ? "USDT" : rawSym;
      if (bal > 0) {
        hasExplicit = true;
        explicitTotalUsd += bal * getFallbackPrice(sym, livePrices);
      }
      userBalancesMap.set(sym, (userBalancesMap.get(sym) || 0) + bal);
    });
  }

  const totalFiatWallets = Number(profileDepositWallet || 0) + Number(profileInterestWallet || 0);

  if (hasExplicit) {
    // If admin credited fiat deposit_wallet / interest_wallet beyond explicit crypto rows, reflect the excess in USDT
    if (totalFiatWallets > explicitTotalUsd + 0.01) {
      const excess = totalFiatWallets - explicitTotalUsd;
      userBalancesMap.set("USDT", (userBalancesMap.get("USDT") || 0) + excess);
    }
    return userBalancesMap;
  }

  // 2. Otherwise compute from approved deposits & profile fiat wallets
  const depositsByCoin = new Map<string, number>();
  let totalApprovedDepositsUsd = 0;

  if (approvedDeposits && approvedDeposits.length > 0) {
    approvedDeposits.forEach((dep) => {
      if (dep.status !== "approved") return;

      const gName = String(dep.gateway_name || "").toUpperCase();
      let sym = "";
      if (dep.crypto_symbol) {
        const raw = String(dep.crypto_symbol).toUpperCase();
        sym = raw === "ATFC" ? "USDT" : raw;
      } else if (gName.includes("XRP") || gName.includes("RIPPLE")) {
        sym = "XRP";
      } else if (gName.includes("BTC") || gName.includes("BITCOIN")) {
        sym = "BTC";
      } else if (gName.includes("ETH") || gName.includes("ETHEREUM")) {
        sym = "ETH";
      } else if (gName.includes("SOL") || gName.includes("SOLANA")) {
        sym = "SOL";
      } else {
        sym = "USDT";
      }

      const depUsd = dep.crypto_amount
        ? Number(dep.crypto_amount) * getFallbackPrice(sym, livePrices)
        : Number(dep.final_amount || dep.amount || 0);

      depositsByCoin.set(sym, (depositsByCoin.get(sym) || 0) + depUsd);
      totalApprovedDepositsUsd += depUsd;
    });
  }

  if (totalFiatWallets > 0) {
    if (totalApprovedDepositsUsd > 0) {
      const scale =
        totalFiatWallets < totalApprovedDepositsUsd
          ? totalFiatWallets / totalApprovedDepositsUsd
          : 1.0;

      depositsByCoin.forEach((depUsd, sym) => {
        const coinPrice = getFallbackPrice(sym, livePrices);
        const activeUsd = depUsd * scale;
        const coinQty = coinPrice > 0 ? activeUsd / coinPrice : activeUsd;
        userBalancesMap.set(sym, (userBalancesMap.get(sym) || 0) + coinQty);
      });

      if (totalFiatWallets > totalApprovedDepositsUsd) {
        const excess = totalFiatWallets - totalApprovedDepositsUsd;
        userBalancesMap.set("USDT", (userBalancesMap.get("USDT") || 0) + excess);
      }
    } else {
      // Direct admin credit / unallocated balance -> 100% visible in USDT
      userBalancesMap.set("USDT", totalFiatWallets);
    }
  }

  return userBalancesMap;
}
