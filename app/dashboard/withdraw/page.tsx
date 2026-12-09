"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import WithdrawModal from "@/components/dashboard/WithdrawModal";
import { ArrowUpRight, History, Plus, QrCode, Eye, CheckCircle2, X, ExternalLink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getActiveUser } from "@/lib/auth/activeUser";
import Link from "next/link";

export default function WithdrawPage() {
  const [userEmail, setUserEmail] = useState("");
  const [depositWallet, setDepositWallet] = useState(0);
  const [interestWallet, setInterestWallet] = useState(0);
  const [payoutMethod, setPayoutMethod] = useState("");
  const [payoutAddress, setPayoutAddress] = useState("");
  const [payoutQrCodeUrl, setPayoutQrCodeUrl] = useState<string | null>(null);
  
  const [withdrawLogs, setWithdrawLogs] = useState<any[]>([]);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [viewingLogQr, setViewingLogQr] = useState<any | null>(null);

  const fetchWithdrawData = async () => {
    const supabase = createClient();
    const activeUser = await getActiveUser(supabase);
    if (activeUser) {
      setUserEmail(activeUser.email);
      const { data: profile } = await supabase
        .from("profiles")
        .select("deposit_wallet, interest_wallet, payout_method, payout_address, payout_qr_code_url")
        .eq("id", activeUser.id)
        .single();
        
      if (profile) {
        setDepositWallet(Number(profile.deposit_wallet || 0));
        setInterestWallet(Number(profile.interest_wallet || 0));
        setPayoutMethod(profile.payout_method || "");
        setPayoutAddress(profile.payout_address || "");
        setPayoutQrCodeUrl(profile.payout_qr_code_url || null);
      }

      const { data: logs } = await supabase
        .from("withdrawals")
        .select("*")
        .eq("user_id", activeUser.id)
        .order("created_at", { ascending: false });
        
      if (logs) setWithdrawLogs(logs);
    }
  };

  useEffect(() => {
    fetchWithdrawData();
  }, []);

  return (
    <DashboardLayout userEmail={userEmail}>
      <div className="space-y-6 text-[#F5F2EA]">
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#F5F2EA]">Withdraw Funds</h1>
            <p className="text-xs sm:text-sm text-[#A8A49B] mt-1">Request payout from your Interest Wallet or Deposit Wallet.</p>
          </div>

          <button
            type="button"
            onClick={() => setIsWithdrawOpen(true)}
            className="min-h-[42px] px-5 rounded-[7px] bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-xs font-bold flex items-center space-x-2 cursor-pointer shadow-xs transition-all self-start sm:self-auto hover:-translate-y-0.5 active:translate-y-0.5"
          >
            <Plus className="w-4 h-4 text-[#F2D06B]" />
            <span>Request Withdrawal</span>
          </button>
        </div>

        {/* Balance & Payout Destination Stat Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <div className="bg-[#111115] border border-[#25252E] rounded-[10px] p-6 shadow-2xs relative overflow-hidden">
            <div className="text-xs text-[#6F6C65] font-bold uppercase tracking-wider">Interest Wallet (Earnings)</div>
            <div className="text-3xl font-bold font-mono text-[#F2D06B] mt-1">${interestWallet.toFixed(2)}</div>
            <p className="text-[11px] text-[#6F6C65] mt-1">Settled yields ready for withdrawal</p>
          </div>

          <div className="bg-[#111115] border border-[#25252E] rounded-[10px] p-6 shadow-2xs relative overflow-hidden">
            <div className="text-xs text-[#6F6C65] font-bold uppercase tracking-wider">Deposit Wallet</div>
            <div className="text-3xl font-bold font-mono text-[#F5F2EA] mt-1">${depositWallet.toFixed(2)}</div>
            <p className="text-[11px] text-[#6F6C65] mt-1">Available principal capital</p>
          </div>

          <div className="bg-[#111115] border border-[#25252E] rounded-[10px] p-5 shadow-2xs relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="text-xs text-[#6F6C65] font-bold uppercase tracking-wider flex items-center gap-1.5">
                <QrCode className="w-3.5 h-3.5 text-[#F5F2EA]" />
                <span>My Payout Destination</span>
              </div>
              <Link
                href="/dashboard/profile"
                className="text-[11px] text-[#F5F2EA] hover:underline font-bold inline-flex items-center gap-1"
              >
                <span>Edit</span>
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            {payoutQrCodeUrl ? (
              <div className="flex items-center gap-3 my-2 bg-[#0A0A0C] p-2.5 rounded-[8px] border border-[#25252E]">
                <img
                  src={payoutQrCodeUrl}
                  alt="Saved QR"
                  className="w-12 h-12 object-contain rounded-[6px] bg-[#111115] border border-[#25252E] flex-shrink-0"
                />
                <div className="overflow-hidden">
                  <div className="text-xs font-bold text-[#F5F2EA] flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-[#F2D06B] flex-shrink-0" />
                    <span className="truncate">{payoutMethod || "Custom Wallet"}</span>
                  </div>
                  <div className="text-[10px] font-mono text-[#6F6C65] truncate mt-0.5 max-w-[170px]">
                    {payoutAddress || "QR Code on file"}
                  </div>
                </div>
              </div>
            ) : (
              <div className="my-2 bg-amber-500/10 border border-amber-500/20 rounded-[8px] p-2.5 text-center">
                <p className="text-[11px] text-[#F2D06B] font-medium">
                  No QR code uploaded yet.
                </p>
                <Link
                  href="/dashboard/profile"
                  className="text-[11px] font-bold text-[#F5F2EA] underline mt-0.5 inline-block"
                >
                  Upload QR in Profile
                </Link>
              </div>
            )}

            <div className="text-[10px] text-[#6F6C65]">
              Expedites withdrawal processing & scanning
            </div>
          </div>
        </div>

        {/* Withdraw Logs Table */}
        <div className="bg-[#111115] border border-[#25252E] rounded-[10px] p-6 shadow-2xs">
          <h3 className="text-sm font-bold text-[#F5F2EA] mb-4 flex items-center space-x-2">
            <History className="w-4 h-4 text-[#D4AF37]" />
            <span>Withdrawal History Ledger</span>
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#25252E] text-[#6F6C65] uppercase text-[10px] font-mono tracking-wider">
                  <th className="pb-3">Wallet Source</th>
                  <th className="pb-3">Method</th>
                  <th className="pb-3">Amount</th>
                  <th className="pb-3">Payout Destination</th>
                  <th className="pb-3 text-center">Payout QR</th>
                  <th className="pb-3">Status</th>
                  <th className="pb-3">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#16161C]">
                {withdrawLogs.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-[#6F6C65] text-xs font-medium">
                      No withdrawal requests found.
                    </td>
                  </tr>
                ) : (
                  withdrawLogs.map((log) => {
                    const qrUrl = log.qr_code_url || log.account_details?.qr_code_url;
                    const destinationText =
                      typeof log.account_details === "object"
                        ? log.account_details?.details || log.payout_details || "-"
                        : log.payout_details || log.account_details || "-";

                    return (
                      <tr key={log.id} className="hover:bg-[#0A0A0C] transition-colors">
                        <td className="py-3 font-bold text-[#F5F2EA] uppercase">{log.wallet_type}</td>
                        <td className="py-3 font-semibold text-[#A8A49B]">{log.method_name || "Crypto"}</td>
                        <td className="py-3 font-mono font-bold text-[#F5F2EA]">-${Number(log.amount).toFixed(2)}</td>
                        <td className="py-3 font-mono text-[#6F6C65] text-[11px] truncate max-w-[180px]">
                          {destinationText}
                        </td>
                        <td className="py-3 text-center">
                          {qrUrl ? (
                            <button
                              type="button"
                              onClick={() => setViewingLogQr(log)}
                              className="px-2.5 py-1 rounded-[6px] bg-[#0A0A0C] hover:bg-[#1C1C24] text-[#F5F2EA] border border-[#25252E] text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer shadow-2xs"
                            >
                              <QrCode className="w-3.5 h-3.5" />
                              <span>View QR</span>
                            </button>
                          ) : (
                            <span className="text-[#A8A49B] text-[11px]">-</span>
                          )}
                        </td>
                        <td className="py-3">
                          <span className={`px-2.5 py-0.5 rounded-[5px] text-[10px] font-bold uppercase ${
                            log.status === "approved" ? "bg-[#D4AF37]/15 text-[#F2D06B] border border-[#F2D06B]" :
                            log.status === "rejected" ? "bg-rose-500/10 text-rose-400 border border-rose-500/25" :
                            "bg-[#D4AF37]/10 text-[#F2D06B] border border-[#D4AF37]/30"
                          }`}>
                            {log.status}
                          </span>
                        </td>
                        <td className="py-3 text-[#6F6C65] text-[11px] font-mono">{new Date(log.created_at).toLocaleDateString()}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Withdrawal Modal */}
        <WithdrawModal
          isOpen={isWithdrawOpen}
          onClose={() => setIsWithdrawOpen(false)}
          interestBalance={interestWallet}
          depositBalance={depositWallet}
          onSuccess={fetchWithdrawData}
        />

        {/* View Withdrawal Record QR Modal */}
        {viewingLogQr && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#111115] border border-[#25252E] rounded-2xl p-6 w-full max-w-sm space-y-4 shadow-2xl relative">
              <div className="flex items-center justify-between border-b border-[#1E1E26] pb-3">
                <div className="flex items-center gap-2">
                  <QrCode className="w-4 h-4 text-[#F2D06B]" />
                  <span className="text-sm font-extrabold text-[#F5F2EA]">Withdrawal Payout QR</span>
                </div>
                <button
                  type="button"
                  onClick={() => setViewingLogQr(null)}
                  className="p-1 rounded-lg text-slate-400 hover:text-[#D6D2C9] hover:bg-[#1A1A22]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-4 bg-[#141419] border border-[#25252E] rounded-xl flex items-center justify-center">
                <img
                  src={viewingLogQr.qr_code_url || viewingLogQr.account_details?.qr_code_url}
                  alt="Withdrawal Payout QR"
                  className="max-h-72 w-auto object-contain rounded-lg shadow-xs"
                />
              </div>

              <div className="space-y-1.5 text-xs text-[#D6D2C9]">
                <div className="flex justify-between">
                  <span className="text-slate-400">Method:</span>
                  <span className="font-bold">{viewingLogQr.method_name || "Crypto"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Amount Requested:</span>
                  <span className="font-mono font-bold text-[#F2D06B]">${Number(viewingLogQr.amount).toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Status:</span>
                  <span className="uppercase font-bold text-[10px]">{viewingLogQr.status}</span>
                </div>
                <div className="pt-2 border-t border-[#1E1E26]">
                  <div className="text-slate-400 text-[10px] uppercase font-bold mb-1">Destination:</div>
                  <div className="font-mono text-[11px] text-[#E8E2D2] break-all bg-[#1A1A22] p-2 rounded-lg">
                    {typeof viewingLogQr.account_details === "object"
                      ? viewingLogQr.account_details?.details || viewingLogQr.payout_details || "-"
                      : viewingLogQr.account_details || viewingLogQr.payout_details || "-"}
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setViewingLogQr(null)}
                className="w-full py-2.5 rounded-xl bg-[#1A1A22] hover:bg-slate-200 text-[#D6D2C9] text-xs font-bold transition-colors cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        )}

      </div>
    </DashboardLayout>
  );
}
