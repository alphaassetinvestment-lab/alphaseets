"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import DashboardLayout from "@/components/dashboard/DashboardLayout";
import { MessageSquare, Send, CheckCircle2, Clock, AlertCircle, Loader2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { getActiveUser } from "@/lib/auth/activeUser";

export default function DashboardSupportPage() {
  const [userEmail, setUserEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ text: string; type: "success" | "error" } | null>(null);

  const loadTickets = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/support?scope=mine");
      const json = await res.json();
      if (json?.success && Array.isArray(json.data)) {
        setTickets(json.data);
      }
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    (async () => {
      const supabase = createClient();
      const activeUser = await getActiveUser(supabase);
      if (activeUser) {
        setUserEmail(activeUser.email);
        setFullName(activeUser.full_name || "");
      }
      await loadTickets();
    })();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fullName || userEmail.split("@")[0],
          email: userEmail,
          subject,
          message,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setFeedback({ text: json?.error || "Failed to send support ticket.", type: "error" });
      } else {
        setSubject("");
        setMessage("");
        setFeedback({ text: "Support ticket submitted! Our team will reply shortly.", type: "success" });
        await loadTickets();
      }
    } catch (err: any) {
      setFeedback({ text: err?.message || "Network error.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <DashboardLayout userEmail={userEmail}>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="pb-5 border-b border-[#E5E5E0]">
          <p className="text-xs text-[#7A7A82] font-medium">Direct Help Desk</p>
          <h1 className="text-2xl font-bold text-[#0E0E10] tracking-tight mt-0.5">
            Support &amp; Messages
          </h1>
          <p className="text-xs text-[#4A4A52] mt-1">
            Report an issue, ask about deposits or withdrawals, or track replies from our support desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Submit New Ticket */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E5E0] p-6 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#FBF7E9] border border-[#EEDCA3] flex items-center justify-center text-[#C9A227]">
                <MessageSquare className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#0E0E10]">New Support Message</h2>
                <p className="text-[11px] text-[#7A7A82]">Replies appear directly in your dashboard</p>
              </div>
            </div>

            {feedback && (
              <div
                className={`p-3 rounded-xl text-xs flex items-start gap-2 border ${
                  feedback.type === "success"
                    ? "bg-emerald-50 border-emerald-200 text-emerald-700"
                    : "bg-red-50 border-red-200 text-red-700"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold text-[#4A4A52] uppercase tracking-wider mb-1.5">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Deposit confirmation or account question"
                  className="hm-input text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#4A4A52] uppercase tracking-wider mb-1.5">
                  Message
                </label>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your issue clearly..."
                  className="hm-input text-xs"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full h-10 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-[#C9A227]" />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send className="w-3.5 h-3.5 text-[#C9A227]" />
                    <span>Submit Ticket</span>
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Ticket History */}
          <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E5E0] p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#0E0E10]">Your Tickets</h2>
              <span className="text-xs font-mono text-[#7A7A82]">{tickets.length} total</span>
            </div>

            {loading ? (
              <div className="py-10 flex items-center justify-center text-xs text-[#7A7A82] gap-2">
                <Loader2 className="w-4 h-4 animate-spin text-[#C9A227]" />
                <span>Loading messages…</span>
              </div>
            ) : tickets.length === 0 ? (
              <div className="py-12 text-center text-xs text-[#7A7A82] bg-[#F7F7F5] rounded-xl border border-[#EFEFEB]">
                You haven&apos;t sent any support messages yet.
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-semibold text-[#0E0E10]">{t.subject}</h3>
                        <p className="text-[11px] text-[#7A7A82] font-mono mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(t.created_at).toLocaleString()}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${
                          t.status === "replied"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : t.status === "closed"
                            ? "bg-[#EFEFEB] text-[#4A4A52] border-[#E5E5E0]"
                            : "bg-[#FBF7E9] text-[#8F6F12] border-[#EEDCA3]"
                        }`}
                      >
                        {t.status}
                      </span>
                    </div>

                    <p className="text-xs text-[#4A4A52] whitespace-pre-wrap leading-relaxed">
                      {t.message}
                    </p>

                    {t.admin_reply && (
                      <div className="p-3.5 rounded-lg bg-white border border-[#EEDCA3] space-y-1">
                        <div className="text-[10px] font-bold uppercase tracking-wider text-[#8F6F12]">
                          Support Desk Reply
                        </div>
                        <p className="text-xs text-[#0E0E10] whitespace-pre-wrap leading-relaxed">
                          {t.admin_reply}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
