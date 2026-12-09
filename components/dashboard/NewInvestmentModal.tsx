"use client";

import { useState } from "react";
import { X, TrendingUp, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getActiveUser } from "@/lib/auth/activeUser";

interface InvestmentPlan {
  id: string;
  name: string;
  min_amount: number;
  max_amount: number;
  interest_rate: number;
  return_type: string;
  repeat_time: number;
}

interface NewInvestmentModalProps {
  isOpen: boolean;
  depositBalance: number;
  interestBalance?: number;
  plans: InvestmentPlan[];
  onClose: () => void;
  onSuccess: () => void;
}

export default function NewInvestmentModal({
  isOpen,
  depositBalance,
  interestBalance = 0,
  plans,
  onClose,
  onSuccess,
}: NewInvestmentModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<InvestmentPlan | null>(plans[0] || null);
  const [walletType, setWalletType] = useState<"deposit_wallet" | "interest_wallet">("deposit_wallet");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const currentBalance = walletType === "deposit_wallet" ? depositBalance : interestBalance;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan) { setError("Please select an investment plan."); return; }
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount < selectedPlan.min_amount || numAmount > selectedPlan.max_amount) {
      setError(`Amount must be between $${selectedPlan.min_amount.toLocaleString()} and $${selectedPlan.max_amount.toLocaleString()} for the ${selectedPlan.name} plan.`);
      return;
    }
    if (numAmount > currentBalance) {
      setError(`Insufficient balance. Available: $${currentBalance.toLocaleString()}`);
      return;
    }

    setLoading(true);
    setError(null);

    const supabase = createClient();
    const activeUser = await getActiveUser(supabase);
    if (!activeUser) { setError("Session expired. Please log in again."); setLoading(false); return; }

    const { data: rpcResult, error: rpcError } = await supabase.rpc("process_investment_rpc", {
      p_user_id: activeUser.id,
      p_plan_id: selectedPlan.id,
      p_amount: numAmount,
      p_wallet_type: walletType,
    });

    if (rpcError || (rpcResult && !rpcResult.success)) {
      setError(rpcError?.message || rpcResult?.message || "Failed to process investment.");
      setLoading(false);
      return;
    }

    setLoading(false);
    onSuccess();
    onClose();
  };

  const dailyRoi = selectedPlan && amount && !isNaN(parseFloat(amount))
    ? (parseFloat(amount) * selectedPlan.interest_rate) / 100
    : null;

  return (
    <div className="hm-modal-overlay">
      <div className="hm-modal max-w-xl">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-slate-400 hover:text-[#D6D2C9] hover:bg-[#1A1A22] transition-colors"
        >
          <X className="w-4.5 h-4.5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center text-[#F2D06B]">
            <TrendingUp className="w-5 h-5 text-[#F2D06B]" />
          </div>
          <div>
            <h3 className="text-[17px] font-extrabold text-[#F5F2EA]">Invest in Plan</h3>
            <p className="text-[12px] text-slate-400 mt-0.5">Subscribe to algorithmic yield compounding</p>
          </div>
        </div>

        {error && (
          <div className="mb-5 bg-rose-500/10 border border-rose-500/25 rounded-xl p-3 flex items-center gap-2.5 text-rose-400 text-[13px] font-medium">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Plan Selector */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[11px] font-bold text-[#A8A49B] uppercase tracking-widest">
                Select Investment Tier ({plans.length})
              </label>
              {selectedPlan && (
                <span className="text-[11px] font-bold text-[#F2D06B]">
                  {selectedPlan.name} selected
                </span>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-56 overflow-y-auto p-1.5 border border-[#25252E] rounded-xl bg-[#141419]">
              {plans.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedPlan(p)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedPlan?.id === p.id
                      ? "border-[#D4AF37]/50 bg-[#16161C] ring-2 ring-[#D4AF37]/30 shadow-xs"
                      : "border-[#25252E] bg-[#111115] hover:border-[#32323E] hover:bg-[#141419]"
                  }`}
                >
                  <p className="text-[13px] font-extrabold text-[#F5F2EA] truncate">{p.name}</p>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-[15px] font-extrabold text-[#F2D06B] font-mono">{p.interest_rate}%</span>
                    <span className="text-[10px] font-medium text-slate-400">/ week</span>
                  </div>
                  <div className="text-[10px] text-[#A8A49B] mt-1 flex justify-between">
                    <span>{p.repeat_time} wks</span>
                    <span className="font-semibold text-[#D6D2C9]">${p.min_amount.toLocaleString()}–${p.max_amount.toLocaleString()}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Wallet */}
          <div>
            <label className="block text-[11px] font-bold text-[#A8A49B] uppercase tracking-widest mb-2">
              Pay From
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setWalletType("deposit_wallet")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  walletType === "deposit_wallet"
                    ? "border-[#D4AF37]/30 bg-[#D4AF37]/6 ring-1 ring-[#D4AF37]/40 shadow-xs"
                    : "border-[#25252E] bg-[#111115] hover:border-[#32323E]"
                }`}
              >
                <p className="text-[11px] font-semibold text-[#A8A49B]">Deposit Wallet</p>
                <p className="text-[18px] font-extrabold text-[#F5F2EA] mt-1 font-mono">${depositBalance.toLocaleString()}</p>
              </button>
              <button
                type="button"
                onClick={() => setWalletType("interest_wallet")}
                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                  walletType === "interest_wallet"
                    ? "border-[#D4AF37]/30 bg-[#D4AF37]/6 ring-1 ring-[#D4AF37]/40 shadow-xs"
                    : "border-[#25252E] bg-[#111115] hover:border-[#32323E]"
                }`}
              >
                <p className="text-[11px] font-semibold text-[#A8A49B]">Interest Wallet</p>
                <p className="text-[18px] font-extrabold text-emerald-400 mt-1 font-mono">${interestBalance.toLocaleString()}</p>
              </button>
            </div>
          </div>

          {/* Amount */}
          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[11px] font-bold text-[#A8A49B] uppercase tracking-widest">
                Investment Amount (USD)
              </label>
              {selectedPlan && (
                <span className="text-[11px] text-slate-400 font-mono">
                  ${selectedPlan.min_amount.toLocaleString()} – ${selectedPlan.max_amount.toLocaleString()}
                </span>
              )}
            </div>
            <input
              type="number"
              min={selectedPlan?.min_amount || 500}
              max={selectedPlan?.max_amount || 20000000}
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="e.g. 1000"
              className="hm-input font-mono font-bold text-base"
            />
          </div>

          {/* ROI Preview */}
          {selectedPlan && dailyRoi !== null && (
            <div className="bg-[#0A0A0C] border border-[#D4AF37]/30 text-white rounded-xl p-4 space-y-2.5 shadow-md">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#D4AF37] mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Projected Yield Returns</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-slate-300">Weekly ROI:</span>
                <span className="font-extrabold font-mono text-[#D4AF37]">${dailyRoi.toFixed(2)} / week</span>
              </div>
              <div className="flex justify-between text-[13px] border-t border-[#D4AF37]/30 pt-2">
                <span className="text-slate-300">Total Return ({selectedPlan.repeat_time} weeks):</span>
                <span className="font-extrabold font-mono text-emerald-400">${(dailyRoi * selectedPlan.repeat_time).toFixed(2)}</span>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-1">
            <button type="button" onClick={onClose} className="hm-btn hm-btn-secondary text-[13px] cursor-pointer">
              Cancel
            </button>
            <button type="submit" disabled={loading} className="py-2.5 px-5 rounded-xl bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-[13px] font-bold shadow-xs cursor-pointer flex items-center gap-2 transition-all">
              {loading ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Subscribing…</span></>
              ) : (
                <span>Confirm Investment</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
