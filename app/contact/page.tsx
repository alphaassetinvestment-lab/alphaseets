"use client";

import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import PageHero from "@/components/landing/PageHero";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, ShieldCheck } from "lucide-react";
import { useState } from "react";

import { createClient } from "@/lib/supabase/client";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setErrorMsg(json?.error || "Unable to send your message right now. Please try again.");
      } else {
        setSubmitted(true);
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "Network error while submitting your message.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F7F5] text-[#4A4A52] flex flex-col font-sans relative overflow-hidden">
      <Navbar />

      <main className="flex-1 relative z-10 pb-20">
        
        {/* Architectural 2-Column Hero */}
        <PageHero
          badge="Direct Investor Support Desk"
          title="Contact Our Institutional"
          titleHighlight="Support & VIP Desk"
          subtitle="Have questions regarding your investments, deposit verification, or technical account assistance? Our support desk is available 24/7."
          icon={MessageSquare}
          breadcrumb="Contact Support"
          stats={[
            { label: "Average Response", value: "< 2 Hours" },
            { label: "Desk Availability", value: "24/7/365" },
            { label: "Ticket Security", value: "Encrypted" },
          ]}
          hudContent={
            <div className="space-y-3 py-1 text-xs font-medium">
              <div className="p-3 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-[#8F6F12]" />
                  <span className="font-extrabold text-[#0E0E10]">Current Queue SLA</span>
                </div>
                <span className="font-mono font-extrabold text-emerald-700">~ 12 Mins</span>
              </div>

              <div className="p-3 rounded-xl bg-[#D4AF37]/5 border border-[#EEDCA3] flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#8F6F12]" />
                  <span className="font-extrabold text-[#0E0E10]">Encrypted Communication</span>
                </div>
                <span className="font-mono font-bold text-[#8F6F12]">AES-256</span>
              </div>
            </div>
          }
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            
            {/* Left Glass Info Cards */}
            <div className="space-y-4">
              
              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1A160D]/10 to-[#D4AF37]/10 rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
                <div className="relative bg-white backdrop-blur-xl border border-white/80 rounded-2xl p-6 flex items-center space-x-4 shadow-xl shadow-slate-900/5">
                  <div className="w-12 h-12 rounded-xl bg-[#FBF7E9] border border-[#D4AF37]/20 text-[#8F6F12] flex items-center justify-center font-bold flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0E0E10]">Email Direct Support</h4>
                    <p className="text-xs text-[#4A4A52] font-mono">support@alpha-assets.com</p>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1A160D]/10 to-[#D4AF37]/10 rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
                <div className="relative bg-white backdrop-blur-xl border border-white/80 rounded-2xl p-6 flex items-center space-x-4 shadow-xl shadow-slate-900/5">
                  <div className="w-12 h-12 rounded-xl bg-[#FBF7E9] border border-[#EEDCA3] text-[#8F6F12] flex items-center justify-center font-bold flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0E0E10]">24/7 VIP Telephone Line</h4>
                    <p className="text-xs text-[#4A4A52] font-mono">+1 (800) 555-ALPHA</p>
                  </div>
                </div>
              </div>

              <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#0A0A0C]/10 to-[#14110B]/10 rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
                <div className="relative bg-white backdrop-blur-xl border border-white/80 rounded-2xl p-6 flex items-center space-x-4 shadow-xl shadow-slate-900/5">
                  <div className="w-12 h-12 rounded-xl bg-[#F7F7F5] border border-[#0A0A0C]/10 text-[#0E0E10] flex items-center justify-center font-bold flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-[#0E0E10]">Global Corporate Office</h4>
                    <p className="text-xs text-[#4A4A52] font-medium">75 Wall Street, Financial District, New York, NY 10005</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Glass Form */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#1A160D]/15 to-[#D4AF37]/15 rounded-3xl blur-md opacity-60 group-hover:opacity-100 transition duration-500" />
              
              <div className="relative bg-white backdrop-blur-xl border border-white/80 rounded-2xl p-8 shadow-xl shadow-slate-900/5">
                {submitted ? (
                  <div className="text-center py-12 space-y-4">
                    <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center mx-auto shadow-sm">
                      <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-black text-[#0E0E10]">Message Sent Successfully!</h3>
                    <p className="text-xs text-[#4A4A52] font-medium">Our support desk will respond to <strong className="font-mono text-[#8F6F12]">{formData.email}</strong> within 2 hours.</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMsg && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
                        {errorMsg}
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-bold text-[#4A4A52] uppercase tracking-wider mb-1">Your Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl px-3.5 py-2.5 text-xs text-[#0E0E10] font-bold focus:outline-none focus:border-[#EEDCA3] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4A4A52] uppercase tracking-wider mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl px-3.5 py-2.5 text-xs text-[#0E0E10] font-bold focus:outline-none focus:border-[#EEDCA3] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4A4A52] uppercase tracking-wider mb-1">Subject</label>
                      <input
                        type="text"
                        required
                        placeholder="Deposit Inquiry"
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl px-3.5 py-2.5 text-xs text-[#0E0E10] font-bold focus:outline-none focus:border-[#EEDCA3] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#4A4A52] uppercase tracking-wider mb-1">Message</label>
                      <textarea
                        rows={4}
                        required
                        placeholder="Describe your inquiry..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-xl px-3.5 py-2.5 text-xs text-[#0E0E10] font-medium focus:outline-none focus:border-[#EEDCA3] focus:ring-1 focus:ring-[#D4AF37]"
                      />
                    </div>

                    <button
                      type="submit"
                      className="minimal-btn-primary w-full py-3.5 px-4 text-xs font-extrabold flex items-center justify-center space-x-2 shadow-md shadow-[#D4AF37]/15 cursor-pointer"
                    >
                      <span>Send Support Ticket</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
