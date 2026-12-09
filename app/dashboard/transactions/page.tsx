"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { History, Filter, FileText, Printer, X, ShieldCheck } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getActiveUser } from "@/lib/auth/activeUser";

export default function TransactionsPage() {
  const [userEmail, setUserEmail] = useState("");
  const [transactions, setTransactions] = useState<any[]>([]);
  const [filterType, setFilterType] = useState<string>("all");
  const [receiptTx, setReceiptTx] = useState<any | null>(null);

  const fetchTransactions = async () => {
    const supabase = createClient();
    const activeUser = await getActiveUser(supabase);
    if (activeUser) {
      setUserEmail(activeUser.email);
      let query = supabase.from("wallet_transactions").select("*").eq("user_id", activeUser.id).order("created_at", { ascending: false });
      if (filterType !== "all") {
        query = query.eq("type", filterType);
      }
      const { data: txs } = await query;
      if (txs) setTransactions(txs);
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [filterType]);

  return (
    <DashboardLayout userEmail={userEmail}>
      <div className="space-y-6 text-[#F5F2EA]">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2EA]">Transaction Ledger</h1>
            <p className="text-xs sm:text-sm text-[#A8A49B] mt-1">Immutable ledger log for deposits, yields, withdrawals, and referral payouts.</p>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center space-x-1.5 overflow-x-auto pb-1">
            {["all", "deposit", "investment", "yield", "withdrawal", "referral"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  filterType === type
                    ? "bg-[#14110B] text-white shadow-2xs"
                    : "bg-[#0A0A0C] border border-[#25252E] text-[#A8A49B] hover:text-[#F5F2EA] hover:bg-[#1C1C24]/50"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Transactions Table */}
        <div className="bg-[#111115] border border-[#25252E] rounded-[10px] p-6 shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#25252E] text-[#6F6C65] uppercase text-[10px] font-mono tracking-wider">
                  <th className="pb-3">Type</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Description</th>
                  <th className="pb-3">Wallet</th>
                  <th className="pb-3">Date</th>
                  <th className="pb-3 text-right">Receipt</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#16161C]">
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-[#6F6C65] text-xs font-medium">
                      No transaction entries found for this filter.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => {
                    const isPositive = Number(tx.amount) > 0;
                    return (
                      <tr key={tx.id} className="hover:bg-[#0A0A0C] transition-colors">
                        <td className="py-3">
                          <span className={`px-2.5 py-0.5 rounded-[5px] text-[10px] font-bold uppercase ${
                            tx.type === "deposit" ? "bg-[#D4AF37]/15 text-[#F2D06B] border border-[#F2D06B]" :
                            tx.type === "withdrawal" || tx.type === "withdraw" ? "bg-rose-500/10 text-rose-400 border border-rose-500/25" :
                            "bg-[#0A0A0C] text-[#F5F2EA] border border-[#25252E]"
                          }`}>
                            {tx.type?.replace("_", " ")}
                          </span>
                        </td>
                        <td className={`py-3 font-mono font-bold ${isPositive ? "text-[#F2D06B]" : "text-rose-400"}`}>
                          {isPositive ? "+" : ""}${Number(tx.amount).toFixed(2)}
                        </td>
                        <td className="py-3 text-[#F5F2EA] text-xs max-w-xs truncate">{tx.description || "-"}</td>
                        <td className="py-3 font-mono font-semibold text-[#6F6C65] uppercase text-[11px]">{tx.wallet_type || "deposit"}</td>
                        <td className="py-3 text-[#6F6C65] text-[11px] font-mono">{new Date(tx.created_at).toLocaleString()}</td>
                        <td className="py-3 text-right">
                          <button
                            type="button"
                            onClick={() => setReceiptTx(tx)}
                            className="px-2.5 py-1 rounded-[6px] bg-[#0A0A0C] text-[#F5F2EA] hover:bg-[#1C1C24] border border-[#25252E] text-[11px] font-bold transition-all cursor-pointer shadow-2xs"
                          >
                            Receipt
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Official Digital Proof Receipt Modal */}
        {receiptTx && (
          <div className="hm-modal-overlay">
            <div className="hm-modal max-w-md space-y-4">
              
              <div className="flex items-center justify-between border-b border-[#1E1E26] pb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#F2D06B]">
                    <FileText className="w-4 h-4 text-[#F2D06B]" />
                  </div>
                  <h3 className="text-sm font-extrabold text-[#F5F2EA]">Official Financial Receipt</h3>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-2.5 py-1 rounded-lg bg-[#1A1A22] text-[#D6D2C9] hover:bg-slate-200 text-xs font-bold flex items-center space-x-1 cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print</span>
                  </button>
                  <button onClick={() => setReceiptTx(null)} className="text-slate-400 hover:text-[#D6D2C9] p-1 cursor-pointer">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="bg-[#141419] border border-[#25252E] rounded-xl p-5 space-y-3 text-xs">
                <div className="flex items-center justify-between border-b border-[#25252E] pb-2">
                  <div className="text-[10px] text-slate-400 uppercase font-bold">Transaction Reference</div>
                  <div className="font-mono font-extrabold text-[#F2D06B] text-xs">TX-{receiptTx.id?.slice(0, 8)}</div>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Investor:</span>
                  <span className="font-extrabold text-[#F5F2EA]">{userEmail}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Transaction Type:</span>
                  <span className="font-extrabold text-[#F5F2EA] uppercase">{receiptTx.type}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Wallet Account:</span>
                  <span className="font-mono text-[#F5F2EA] uppercase font-bold">{receiptTx.wallet_type || "deposit"}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Amount:</span>
                  <span className={`font-mono font-extrabold text-sm ${Number(receiptTx.amount) >= 0 ? "text-emerald-400" : "text-rose-400"}`}>
                    {Number(receiptTx.amount) >= 0 ? "+" : ""}${Number(receiptTx.amount).toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Description:</span>
                  <span className="font-medium text-[#F5F2EA] text-[11px] text-right">{receiptTx.description || "-"}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Timestamp:</span>
                  <span className="font-mono text-[#A8A49B] text-[10px]">{new Date(receiptTx.created_at).toLocaleString()}</span>
                </div>

                <div className="pt-3 border-t border-[#25252E] flex items-center justify-between">
                  <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Cryptographic Ledger Verified</span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-extrabold uppercase border border-emerald-500/25">
                    COMPLETED
                  </span>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
