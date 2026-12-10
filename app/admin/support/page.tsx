"use client";

export const dynamic = "force-dynamic";

import { useEffect, useState } from "react";
import { MessageSquare, Send, CheckCircle2, Clock, AlertCircle, Loader2, RefreshCw } from "lucide-react";

export default function AdminSupportPage() {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | "open" | "replied" | "closed">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const loadTickets = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/support");
      const json = await res.json();
      if (!res.ok || !json?.success) {
        setError(json?.error || "Failed to load support tickets.");
      } else {
        setTickets(json.data || []);
      }
    } catch (err: any) {
      setError(err?.message || "Network error loading tickets.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTickets();
  }, []);

  const filtered = tickets.filter((t) => (filter === "all" ? true : t.status === filter));
  const activeTicket = tickets.find((t) => t.id === selectedId) || filtered[0] || null;

  useEffect(() => {
    if (activeTicket) {
      setReplyText(activeTicket.admin_reply || "");
      setFeedback(null);
    }
  }, [activeTicket?.id]);

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTicket || !replyText.trim()) return;
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch("/api/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeTicket.id,
          admin_reply: replyText.trim(),
          status: "replied",
        }),
      });
      const json = await res.json();
      if (res.ok && json?.success) {
        setFeedback("Reply saved and user notified.");
        await loadTickets();
      } else {
        setError(json?.error || "Failed to send reply.");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (id: string, status: string) => {
    setSaving(true);
    try {
      await fetch("/api/support", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      await loadTickets();
    } finally {
      setSaving(false);
    }
  };

  const openCount = tickets.filter((t) => t.status === "open").length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#0E0E10] tracking-tight">Support Tickets</h1>
          <p className="text-xs text-[#4A4A52] mt-1">
            View and reply to messages from the public contact form and investor dashboards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-lg bg-white border border-[#E5E5E0]">
            {(["all", "open", "replied", "closed"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold capitalize transition-colors cursor-pointer ${
                  filter === tab
                    ? "bg-[#0E0E10] text-white"
                    : "text-[#4A4A52] hover:text-[#0E0E10]"
                }`}
              >
                {tab}
                {tab === "open" && openCount > 0 ? ` (${openCount})` : ""}
              </button>
            ))}
          </div>

          <button
            onClick={loadTickets}
            className="h-9 px-3 rounded-lg bg-white border border-[#E5E5E0] hover:border-[#0E0E10] text-xs font-semibold text-[#0E0E10] inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {error && (
        <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Ticket List */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E5E5E0] p-4 space-y-2 max-h-[72vh] overflow-y-auto">
          {loading ? (
            <div className="py-12 flex items-center justify-center gap-2 text-xs text-[#7A7A82]">
              <Loader2 className="w-4 h-4 animate-spin text-[#C9A227]" />
              <span>Loading tickets…</span>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-xs text-[#7A7A82]">
              No support tickets found for this filter.
            </div>
          ) : (
            filtered.map((t) => {
              const isSelected = activeTicket?.id === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedId(t.id)}
                  className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer space-y-1.5 ${
                    isSelected
                      ? "bg-[#FBF7E9] border-[#EEDCA3]"
                      : "bg-[#F7F7F5] border-transparent hover:border-[#E5E5E0]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#0E0E10] truncate">{t.subject}</span>
                    <span
                      className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full border shrink-0 ${
                        t.status === "replied"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : t.status === "closed"
                          ? "bg-white text-[#7A7A82] border-[#E5E5E0]"
                          : "bg-white text-[#8F6F12] border-[#EEDCA3]"
                      }`}
                    >
                      {t.status}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#4A4A52] truncate">
                    {t.name} · <span className="font-mono text-[#7A7A82]">{t.email}</span>
                  </div>
                  <div className="text-[10px] text-[#7A7A82] font-mono">
                    {new Date(t.created_at).toLocaleString()}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Right Detail & Reply Pane */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E5E5E0] p-6">
          {!activeTicket ? (
            <div className="py-16 text-center text-xs text-[#7A7A82] flex flex-col items-center gap-2">
              <MessageSquare className="w-6 h-6 text-[#C9A227]" />
              <span>Select a ticket to read and reply.</span>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#EFEFEB]">
                <div>
                  <h2 className="text-lg font-bold text-[#0E0E10]">{activeTicket.subject}</h2>
                  <p className="text-xs text-[#4A4A52] mt-1">
                    From <strong className="text-[#0E0E10]">{activeTicket.name}</strong> ({activeTicket.email})
                  </p>
                  <p className="text-[11px] text-[#7A7A82] font-mono mt-0.5 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(activeTicket.created_at).toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {activeTicket.status !== "closed" ? (
                    <button
                      onClick={() => handleStatusChange(activeTicket.id, "closed")}
                      disabled={saving}
                      className="px-3 py-1.5 rounded-lg border border-[#E5E5E0] hover:border-[#0E0E10] text-xs font-semibold text-[#0E0E10] cursor-pointer"
                    >
                      Mark Closed
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStatusChange(activeTicket.id, "open")}
                      disabled={saving}
                      className="px-3 py-1.5 rounded-lg border border-[#E5E5E0] hover:border-[#0E0E10] text-xs font-semibold text-[#0E0E10] cursor-pointer"
                    >
                      Reopen
                    </button>
                  )}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#F7F7F5] border border-[#E5E5E0]">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#7A7A82] mb-1.5">
                  User Message
                </div>
                <p className="text-xs text-[#0E0E10] whitespace-pre-wrap leading-relaxed">
                  {activeTicket.message}
                </p>
              </div>

              {feedback && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>{feedback}</span>
                </div>
              )}

              <form onSubmit={handleSendReply} className="space-y-3">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#4A4A52]">
                  Admin Reply {activeTicket.user_id ? "(Delivered to User Dashboard)" : "(Saved on Ticket)"}
                </label>
                <textarea
                  rows={5}
                  required
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write your response to the user..."
                  className="hm-input text-xs"
                />
                <button
                  type="submit"
                  disabled={saving}
                  className="h-10 px-5 rounded-lg bg-[#0E0E10] hover:bg-[#232329] text-white text-xs font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-[#C9A227]" />
                      <span>Sending…</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5 text-[#C9A227]" />
                      <span>Send Reply</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
