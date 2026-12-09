"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { ArrowDownRight, CheckCircle2, XCircle, Clock, ExternalLink, AlertCircle, X, Eye, Download, Image as ImageIcon } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

export default function AdminDepositsPage() {
  const [deposits, setDeposits] = useState<any[]>([]);
  const [filterStatus, setFilterStatus] = useState<string>("pending");
  const [selectedDeposit, setSelectedDeposit] = useState<any | null>(null);
  const [feedback, setFeedback] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [msg, setMsg] = useState<{ text: string; type: "success" | "error" } | null>(null);
  const [isZoomedProof, setIsZoomedProof] = useState(false);

  useEffect(() => {
    fetchDeposits();
  }, []);

  const fetchDeposits = async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("deposits")
      .select("*, profiles(email, full_name)")
      .order("created_at", { ascending: false });

    if (data) setDeposits(data);
  };

  const handleDownloadProof = (url: string, filename: string) => {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleApprove = async (depositId: string) => {
    setSubmitting(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/deposits/approve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          depositId,
          feedback: feedback || "Deposit verified and approved by admin",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message || "Deposit approved and user wallet credited successfully!", type: "success" });
        setTimeout(() => {
          setSelectedDeposit(null);
          fetchDeposits();
        }, 1200);
      } else {
        setMsg({ text: data.error || "Failed to approve deposit.", type: "error" });
      }
    } catch (err: any) {
      setMsg({ text: err.message || "Network error while approving deposit.", type: "error" });
    }

    setSubmitting(false);
  };

  const handleReject = async (depositId: string) => {
    setSubmitting(true);
    setMsg(null);

    try {
      const res = await fetch("/api/admin/deposits/reject", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          depositId,
          feedback: feedback || "Invalid transaction hash or proof",
        }),
      });

      const data = await res.json();
      if (data.success) {
        setMsg({ text: data.message || "Deposit request rejected.", type: "success" });
        setTimeout(() => {
          setSelectedDeposit(null);
          fetchDeposits();
        }, 1200);
      } else {
        setMsg({ text: data.error || "Failed to reject deposit.", type: "error" });
      }
    } catch (err: any) {
      setMsg({ text: err.message || "Network error while rejecting deposit.", type: "error" });
    }

    setSubmitting(false);
  };

  const filteredDeposits = deposits.filter((d) =>
    filterStatus === "all" ? true : d.status === filterStatus
  );

  return (
    <div className="space-y-6">
      
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-[#F5F2EA]">Deposit Requests Queue</h1>
          <p className="text-xs text-[#A8A49B] mt-1">Review manual deposit receipts, verify payment proofs, and credit user wallets.</p>
        </div>

        <div className="flex items-center space-x-2">
          {["pending", "approved", "rejected", "all"].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold uppercase transition-all cursor-pointer ${
                filterStatus === status
                  ? "bg-[#19160E] text-white shadow-xs"
                  : "bg-[#111115] text-[#A8A49B] border border-[#25252E] hover:bg-[#141419]"
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Deposit Requests Table */}
      <div className="minimal-card p-6 border-[#25252E]">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[#25252E] text-[#A8A49B] uppercase text-[10px] tracking-wider">
                <th className="pb-3">Investor</th>
                <th className="pb-3">Gateway</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">TxHash / Reference</th>
                <th className="pb-3 text-center">Proof Receipt</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Submitted Date</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1E1E26]">
              {filteredDeposits.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-slate-400 text-xs font-medium">
                    No deposit records matching filter.
                  </td>
                </tr>
              ) : (
                filteredDeposits.map((dep) => {
                  const proof = dep.proof_url || dep.proof_file;

                  return (
                    <tr key={dep.id} className="hover:bg-[#141419] transition-colors">
                      <td className="py-3">
                        <div className="font-extrabold text-[#F5F2EA]">{dep.profiles?.full_name || "Investor"}</div>
                        <div className="text-[11px] text-[#A8A49B] font-mono">{dep.profiles?.email}</div>
                      </td>
                      <td className="py-3 font-extrabold text-[#E8E2D2] uppercase">{dep.gateway || dep.gateway_name || "USDT TRC20"}</td>
                      <td className="py-3 font-mono font-extrabold text-[#F2D06B]">${Number(dep.amount || dep.final_amount || 0).toFixed(2)}</td>
                      <td className="py-3 font-mono text-[#A8A49B] text-[11px] truncate max-w-[140px]">
                        {dep.transaction_id || dep.trx_id || "-"}
                      </td>
                      <td className="py-3 text-center">
                        {proof ? (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDeposit(dep);
                              setIsZoomedProof(true);
                            }}
                            className="px-2 py-1 rounded-lg bg-[#D4AF37]/10 hover:bg-[#19160E] text-[#F2D06B] hover:text-white border border-[#D4AF37]/20 text-[11px] font-bold inline-flex items-center gap-1 transition-all cursor-pointer shadow-xs"
                          >
                            <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                            <span>View Proof</span>
                          </button>
                        ) : (
                          <span className="text-slate-300 text-[11px]">No File</span>
                        )}
                      </td>
                      <td className="py-3">
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                          dep.status === "approved" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/25" :
                          dep.status === "rejected" ? "bg-rose-500/10 text-rose-400 border border-rose-500/25" :
                          "bg-[#D4AF37]/10 text-[#F2D06B] border border-[#D4AF37]/30"
                        }`}>
                          {dep.status}
                        </span>
                      </td>
                      <td className="py-3 text-[#A8A49B] text-[11px]">{new Date(dep.created_at).toLocaleDateString()}</td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedDeposit(dep);
                            setFeedback("");
                            setMsg(null);
                            setIsZoomedProof(false);
                          }}
                          className="px-3 py-1.5 rounded-xl bg-[#D4AF37]/10 text-[#F2D06B] border border-[#D4AF37]/20 hover:bg-[#19160E] hover:text-white text-xs font-bold transition-all cursor-pointer shadow-xs"
                        >
                          Review Request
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

      {/* Deposit Review Modal */}
      {selectedDeposit && (() => {
        const proof = selectedDeposit.proof_url || selectedDeposit.proof_file;

        return (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-[#111115] border border-[#25252E] rounded-2xl p-6 w-full max-w-lg space-y-4 shadow-2xl relative text-[#E8E2D2] max-h-[92vh] overflow-y-auto">
              
              <div className="flex items-center justify-between border-b border-[#1E1E26] pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[#19160E] flex items-center justify-center text-[#D4AF37]">
                    <ArrowDownRight className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[#F5F2EA]">Review Deposit Request</h3>
                    <p className="text-[11px] text-slate-400">Verify payment proof and disburse deposit wallet balance</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedDeposit(null)}
                  className="text-slate-400 hover:text-[#D6D2C9] p-1 rounded-lg hover:bg-[#1A1A22] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="bg-[#141419] border border-[#25252E] rounded-xl p-4 space-y-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">User:</span>
                  <span className="font-extrabold text-[#F5F2EA]">{selectedDeposit.profiles?.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Gateway:</span>
                  <span className="font-extrabold text-[#F5F2EA] uppercase">{selectedDeposit.gateway || selectedDeposit.gateway_name || "USDT TRC20"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Amount:</span>
                  <span className="font-mono font-extrabold text-[#F2D06B] text-sm">
                    ${Number(selectedDeposit.amount || selectedDeposit.final_amount || 0).toFixed(2)} USD
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#A8A49B]">Transaction Ref / Hash:</span>
                  <span className="font-mono font-bold text-[#F5F2EA] select-all break-all">{selectedDeposit.transaction_id || selectedDeposit.trx_id || "-"}</span>
                </div>
              </div>

              {/* ── Embedded Proof of Payment Card with Zoom ── */}
              {proof ? (
                <div className="bg-gradient-to-b from-[#1A160D]/5 to-transparent border border-[#D4AF37]/20 rounded-2xl p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#F2D06B] uppercase tracking-wider flex items-center gap-1.5">
                      <ImageIcon className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>Uploaded Payment Proof Receipt</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsZoomedProof(true)}
                        className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shadow-xs transition-all"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>Enlarge Receipt</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadProof(proof, `deposit-proof-${selectedDeposit.id}.png`)}
                        className="px-2.5 py-1 rounded-lg bg-[#111115] border border-[#25252E] text-[#D6D2C9] hover:bg-[#141419] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer shadow-xs transition-colors"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download</span>
                      </button>
                    </div>
                  </div>

                  <div
                    onClick={() => setIsZoomedProof(true)}
                    className="relative group bg-[#111115] p-3 rounded-xl border border-[#25252E] hover:border-[#D4AF37]/30 cursor-pointer transition-all flex flex-col items-center justify-center shadow-xs"
                    title="Click to Zoom Fullscreen"
                  >
                    <img
                      src={proof}
                      alt="Deposit Payment Proof"
                      className="max-h-56 w-auto object-contain rounded-lg"
                    />
                    <div className="mt-2 text-center">
                      <span className="text-[10px] font-bold text-[#F2D06B] bg-[#D4AF37]/10 px-2.5 py-1 rounded-full inline-flex items-center gap-1">
                        <Eye className="w-3 h-3 text-[#D4AF37]" />
                        <span>Click to Enlarge / Inspect Document</span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 rounded-xl p-3 text-xs text-[#F2D06B]">
                  <div className="font-bold flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 text-amber-600" />
                    <span>No receipt image uploaded</span>
                  </div>
                  <p className="text-[11px] text-[#F2D06B] mt-1">
                    The user submitted this deposit with transaction reference only: <code className="font-mono">{selectedDeposit.transaction_id || selectedDeposit.trx_id || "N/A"}</code>
                  </p>
                </div>
              )}

              {msg && (
                <div className={`p-3 rounded-xl text-xs flex items-center space-x-2 font-semibold ${
                  msg.type === "success" ? "bg-emerald-500/10 border border-emerald-500/25 text-emerald-400" : "bg-rose-500/10 border border-rose-500/25 text-rose-400"
                }`}>
                  {msg.type === "success" ? <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" /> : <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />}
                  <span>{msg.text}</span>
                </div>
              )}

              {selectedDeposit.status === "pending" && (
                <div className="space-y-4 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-[#A8A49B] uppercase tracking-wider mb-1">
                      Admin Feedback / Note
                    </label>
                    <input
                      type="text"
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Optional feedback for user..."
                      className="w-full bg-[#141419] border border-[#25252E] rounded-xl px-3 py-2 text-xs text-[#F5F2EA] focus:outline-none focus:border-[#D4AF37]/30 focus:ring-1 focus:ring-[#D4AF37]"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleReject(selectedDeposit.id)}
                      className="py-2.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-400 border border-rose-500/25 hover:bg-rose-100 cursor-pointer transition-colors"
                    >
                      {submitting ? "Processing..." : "Reject Deposit"}
                    </button>

                    <button
                      type="button"
                      disabled={submitting}
                      onClick={() => handleApprove(selectedDeposit.id)}
                      className="py-2.5 rounded-xl text-xs font-bold bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] cursor-pointer shadow-md shadow-[#D4AF37]/15 transition-colors"
                    >
                      {submitting ? "Processing..." : "Approve & Credit Wallet"}
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        );
      })()}

      {/* Enlarged Proof Modal */}
      {isZoomedProof && selectedDeposit && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsZoomedProof(false);
          }}
          className="fixed inset-0 z-[100] bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div className="bg-[#111115] rounded-3xl p-6 max-w-2xl w-full space-y-4 shadow-2xl relative text-center border border-[#25252E] max-h-[94vh] flex flex-col">
            <div className="flex items-center justify-between pb-3 border-b border-[#1E1E26] flex-shrink-0">
              <div className="flex items-center gap-2 text-left">
                <div className="w-8 h-8 rounded-lg bg-[#19160E] flex items-center justify-center text-[#D4AF37]">
                  <ImageIcon className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-[#F5F2EA]">Payment Proof Document</h4>
                  <p className="text-[11px] text-slate-400">
                    {selectedDeposit.profiles?.email} • ${Number(selectedDeposit.amount || 0).toFixed(2)} USD
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomedProof(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-[#D6D2C9] hover:bg-[#1A1A22] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-[#141419] p-3 rounded-2xl border border-[#25252E] flex-1 overflow-auto flex items-center justify-center min-h-[300px]">
              <img
                src={selectedDeposit.proof_url || selectedDeposit.proof_file}
                alt="Enlarged Payment Proof"
                className="max-h-[65vh] w-auto object-contain rounded-xl shadow-xs"
              />
            </div>

            <div className="flex items-center gap-2 pt-1 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  const proof = selectedDeposit.proof_url || selectedDeposit.proof_file;
                  if (proof) handleDownloadProof(proof, `deposit-proof-${selectedDeposit.id}.png`);
                }}
                className="flex-1 py-2.5 rounded-xl bg-[#1A1A22] hover:bg-slate-200 text-[#E8E2D2] text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span>Download Document</span>
              </button>
              <button
                type="button"
                onClick={() => setIsZoomedProof(false)}
                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-xs font-bold transition-colors cursor-pointer"
              >
                Close View
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
