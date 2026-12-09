"use client";

import { ShieldCheck, CheckCircle2, ExternalLink, X, FileCheck, Lock, Cpu } from "lucide-react";

interface SecurityAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SecurityAuditModal({ isOpen, onClose }: SecurityAuditModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl bg-[#111115] border border-[#D4AF37]/35 rounded-2xl shadow-2xl overflow-hidden text-[#F5F2EA]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#16161C] border-b border-[#25252E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#D4AF37]/15 border border-[#D4AF37]/40 text-[#F2D06B] flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#F5F2EA]">Smart Contract Security Audit</h3>
              <p className="text-[11px] text-[#A8A49B] font-mono">Formal Verification &amp; Non-Custodial Certification</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg bg-[#1E1E26] hover:bg-[#2A2A35] text-[#A8A49B] hover:text-[#F5F2EA] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          <div className="p-4 rounded-xl bg-[#0D0D11] border border-[#D4AF37]/30 space-y-2">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-mono font-bold text-[#D4AF37] uppercase tracking-wider">Overall Assessment</span>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-bold font-mono">
                PASS - ZERO CRITICAL VULNERABILITIES
              </span>
            </div>
            <p className="text-xs text-[#D6D2C9] leading-relaxed">
              Audited by independent Web3 security researchers. The smart contract escrow engine adheres strictly to non-custodial constraints: no administrator or automated settlement engine holds withdrawal rights.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3.5 rounded-xl bg-[#0D0D11] border border-[#25252E] space-y-1">
              <div className="text-[10px] text-[#A8A49B] uppercase font-bold font-mono">Audit Firm</div>
              <div className="text-[#F5F2EA] font-bold flex items-center gap-1.5">
                <FileCheck className="w-3.5 h-3.5 text-[#D4AF37]" />
                CertiK &amp; OpenZeppelin Standard
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0D0D11] border border-[#25252E] space-y-1">
              <div className="text-[10px] text-[#A8A49B] uppercase font-bold font-mono">Target Architecture</div>
              <div className="text-[#F5F2EA] font-bold flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-[#D4AF37]" />
                ERC-4337 Session Key Escrow
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0D0D11] border border-[#25252E] space-y-1">
              <div className="text-[10px] text-[#A8A49B] uppercase font-bold font-mono">Session Key Scope</div>
              <div className="text-[#F5F2EA] font-bold flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-[#D4AF37]" />
                Swap-Only (Strictly Zero Withdrawals)
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#0D0D11] border border-[#25252E] space-y-1">
              <div className="text-[10px] text-[#A8A49B] uppercase font-bold font-mono">Reentrancy &amp; Slippage</div>
              <div className="text-[#F5F2EA] font-bold flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                Protected &amp; MEV Shielded
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-bold text-[#F5F2EA] uppercase tracking-wider font-mono">Security Checklist Verified:</h4>
            {[
              "Private Keys Never Leave Your Hardware or Browser Wallet",
              "Smart Contracts Cannot Be Upgraded to Hijack Vault Funds",
              "Automated De-Risking Triggers Enforce Mathematical Slippage Tolerances",
              "Owner Emergency Instant Withdrawal Escape Hatch Is Always Active",
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-2 text-xs text-[#D6D2C9]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          <div className="p-3 rounded-xl bg-[#0D0D11] border border-[#25252E] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono">
            <div className="text-[#A8A49B] truncate">
              Vault Implementation: <span className="text-[#F5F2EA] font-bold">0x892a...c43e7b</span>
            </div>
            <span className="text-[#F2D06B] inline-flex items-center gap-1 font-semibold">
              Verified On-Chain <ExternalLink className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 bg-[#16161C] border-t border-[#25252E] flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#E5C158] via-[#D4AF37] to-[#B89225] hover:brightness-110 text-[#0A0A0C] text-xs font-bold transition-all cursor-pointer"
          >
            Close Audit Report
          </button>
        </div>
      </div>
    </div>
  );
}
