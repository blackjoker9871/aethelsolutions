"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Download,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Terminal,
  Trash2,
} from "lucide-react";
import { ProjectIntakeRecord, SubmissionStatus } from "@/lib/server/types";

interface AdminEnquiryDeskProps {
  initialAuthenticated: boolean;
  initialConfigured: boolean;
  initialEnquiries: ProjectIntakeRecord[];
}

const ALL_STATUSES: SubmissionStatus[] = [
  "RECEIVED",
  "REVIEWING",
  "CONTACTED",
  "PROPOSAL",
  "IN_PROGRESS",
  "COMPLETED",
  "ARCHIVED",
];

function getStatusBadgeClass(status: SubmissionStatus): string {
  switch (status) {
    case "RECEIVED":
      return "bg-[#1a1a1a] text-white border-[#1a1a1a]";
    case "REVIEWING":
    case "CONTACTED":
      return "bg-neutral-800 text-white border-neutral-800";
    case "PROPOSAL":
    case "IN_PROGRESS":
      return "bg-[#eef0f2] text-[#1a1a1a] border-black/20 font-bold";
    case "COMPLETED":
      return "bg-emerald-950 text-emerald-100 border-emerald-900";
    case "ARCHIVED":
      return "bg-neutral-100 text-neutral-500 border-black/[0.08]";
  }
}

function formatDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

function formatWhatsAppUrl(phone: string): string | null {
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 7) return null;
  return `https://wa.me/${digits}`;
}

function safeWebsiteUrl(raw: string | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(withProto);
    return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function escapeCsvCell(val: string | null | undefined): string {
  const s = (val ?? "").replace(/\r?\n/g, " ");
  return `"${s.replace(/"/g, '""')}"`;
}

export function AdminEnquiryDesk({
  initialAuthenticated,
  initialConfigured,
  initialEnquiries,
}: AdminEnquiryDeskProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [enquiries, setEnquiries] = useState<ProjectIntakeRecord[]>(initialEnquiries);
  const [selectedRef, setSelectedRef] = useState<string | null>(
    initialEnquiries[0]?.project_reference ?? null
  );
  const [statusFilter, setStatusFilter] = useState<SubmissionStatus | "ALL">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [updatingStatusRef, setUpdatingStatusRef] = useState<string | null>(null);
  const [confirmDeleteRef, setConfirmDeleteRef] = useState<string | null>(null);
  const [deletingRef, setDeletingRef] = useState<string | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const loadEnquiries = async () => {
    setIsRefreshing(true);
    setActionMessage(null);
    try {
      const res = await fetch("/api/admin/enquiries", { cache: "no-store" });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { success: boolean; enquiries?: ProjectIntakeRecord[] };
      if (res.ok && data.success && Array.isArray(data.enquiries)) {
        setEnquiries(data.enquiries);
        setSelectedRef((prev) =>
          data.enquiries?.some((e) => e.project_reference === prev)
            ? prev
            : data.enquiries?.[0]?.project_reference ?? null
        );
      }
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim() || isLoggingIn) return;
    setAuthError(null);
    setIsLoggingIn(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: passcode }),
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        setAuthError(data.message || "Authentication failed.");
        return;
      }
      setPasscode("");
      setAuthenticated(true);
      await loadEnquiries();
    } catch {
      setAuthError("Network error while verifying passcode.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setEnquiries([]);
    setSelectedRef(null);
  };

  const handleStatusChange = async (reference: string, nextStatus: SubmissionStatus) => {
    setUpdatingStatusRef(reference);
    setActionMessage(null);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ projectReference: reference, status: nextStatus }),
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && data.success) {
        const now = new Date().toISOString();
        setEnquiries((prev) =>
          prev.map((item) =>
            item.project_reference === reference
              ? { ...item, status: nextStatus, updated_at: now }
              : item
          )
        );
        setActionMessage(`Updated ${reference} → ${nextStatus}`);
      } else {
        setActionMessage(data.message || "Could not update status.");
      }
    } finally {
      setUpdatingStatusRef(null);
    }
  };

  const handleDelete = async (reference: string) => {
    setDeletingRef(reference);
    setActionMessage(null);
    try {
      const res = await fetch(`/api/admin/enquiries?ref=${encodeURIComponent(reference)}`, {
        method: "DELETE",
      });
      if (res.status === 401) {
        setAuthenticated(false);
        return;
      }
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (res.ok && data.success) {
        setEnquiries((prev) => {
          const next = prev.filter((item) => item.project_reference !== reference);
          setSelectedRef((curr) =>
            curr === reference ? next[0]?.project_reference ?? null : curr
          );
          return next;
        });
        setConfirmDeleteRef(null);
        setActionMessage(`Deleted ${reference}`);
      } else {
        setActionMessage(data.message || "Could not delete enquiry.");
      }
    } finally {
      setDeletingRef(null);
    }
  };

  const filteredEnquiries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (statusFilter !== "ALL" && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.project_reference.toLowerCase().includes(q) ||
        item.name.toLowerCase().includes(q) ||
        item.company.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.industry.toLowerCase().includes(q) ||
        item.problem.toLowerCase().includes(q) ||
        item.system_types.some((m) => m.toLowerCase().includes(q))
      );
    });
  }, [enquiries, statusFilter, searchQuery]);

  const selectedEnquiry = useMemo(
    () =>
      filteredEnquiries.find((e) => e.project_reference === selectedRef) ||
      filteredEnquiries[0] ||
      null,
    [filteredEnquiries, selectedRef]
  );

  const counts = useMemo(() => {
    const received = enquiries.filter((e) => e.status === "RECEIVED").length;
    const active = enquiries.filter((e) =>
      ["REVIEWING", "CONTACTED", "PROPOSAL", "IN_PROGRESS"].includes(e.status)
    ).length;
    const completed = enquiries.filter((e) => e.status === "COMPLETED").length;
    return { total: enquiries.length, received, active, completed };
  }, [enquiries]);

  const handleExportCsv = () => {
    const headers = [
      "Reference",
      "Status",
      "Name",
      "Company",
      "Industry",
      "Email",
      "Phone",
      "Website",
      "Stage",
      "Timeline",
      "Budget",
      "Modules",
      "Problem",
      "Created At",
    ];
    const rows = filteredEnquiries.map((e) =>
      [
        e.project_reference,
        e.status,
        e.name,
        e.company,
        e.industry,
        e.email,
        e.phone,
        e.website || "",
        e.project_stage,
        e.timeline,
        e.budget || "",
        e.system_types.join(" | "),
        e.problem,
        e.created_at,
      ]
        .map(escapeCsvCell)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `aethel-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!authenticated) {
    return (
      <div className="w-full max-w-xl mx-auto px-6 sm:px-10 py-12 sm:py-20">
        <div className="rounded-[28px] bg-[#141414] border border-black/15 shadow-[0_24px_60px_rgba(0,0,0,0.14)] overflow-hidden text-neutral-100">
          <div className="bg-[#1b1b1e] px-5 py-3.5 border-b border-white/[0.08] flex items-center justify-between">
            <div className="flex items-center gap-2 text-[11.5px] font-mono text-neutral-400">
              <Terminal className="w-3.5 h-3.5" />
              <span>aethel@studio:~/admin</span>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10.5px] font-mono uppercase tracking-wider text-neutral-300">
              AUTH REQUIRED
            </span>
          </div>

          <form onSubmit={handleLogin} className="p-6 sm:p-8 font-mono space-y-5">
            <div className="space-y-1.5">
              <div className="text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                // ADMIN ACCESS · ENQUIRY DESK
              </div>
              <h1 className="text-xl sm:text-2xl font-sans font-bold tracking-tight text-white">
                Unlock enquiry console.
              </h1>
              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                Enter your `ADMIN_PASSWORD` passcode to inspect, triage, and export client project briefs.
              </p>
            </div>

            {!initialConfigured && (
              <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 px-4 py-3 text-xs text-amber-200 leading-relaxed">
                `ADMIN_PASSWORD` is not configured in this environment. Add it in Vercel Project Settings or `.env.local` to enable login.
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="admin-passcode" className="block text-[11.5px] text-neutral-300">
                &gt; --passcode *
              </label>
              <input
                id="admin-passcode"
                type="password"
                value={passcode}
                onChange={(e) => {
                  setAuthError(null);
                  setPasscode(e.target.value);
                }}
                placeholder="Enter admin passcode"
                autoFocus
                className="w-full rounded-xl bg-[#1c1c1e] border border-white/10 focus:border-white/45 px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none transition-colors"
              />
              {authError && <p className="text-[11px] text-amber-300">{authError}</p>}
            </div>

            <button
              type="submit"
              disabled={isLoggingIn || !passcode.trim()}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white hover:bg-neutral-200 disabled:opacity-50 text-[#141414] px-5 py-3 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {isLoggingIn ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>verifying...</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>unlock --session</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pb-20 sm:pb-24 space-y-6">
      {/* Top Toolbar & Summary KPIs */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <div className="flex flex-wrap items-center gap-2.5">
          {actionMessage && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#1a1a1a] text-white text-[11px] font-mono">
              <Check className="w-3 h-3" />
              <span>{actionMessage}</span>
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={loadEnquiries}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] hover:border-black/25 px-3.5 py-2 text-[11.5px] font-mono font-semibold text-[#1a1a1a] transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredEnquiries.length === 0}
            className="inline-flex items-center gap-1.5 rounded-full bg-white border border-black/[0.08] hover:border-black/25 disabled:opacity-45 px-3.5 py-2 text-[11.5px] font-mono font-semibold text-[#1a1a1a] transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] hover:bg-black text-white px-3.5 py-2 text-[11.5px] font-mono font-semibold transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Lock</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-[22px] bg-white border border-black/[0.08] p-5">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
            Total Enquiries
          </div>
          <div className="mt-1.5 text-3xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
            {counts.total}
          </div>
        </div>
        <div className="rounded-[22px] bg-[#141414] text-white border border-black/15 p-5">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-400">
            New / Received
          </div>
          <div className="mt-1.5 text-3xl font-bold tracking-tight tabular-nums">
            {counts.received}
          </div>
        </div>
        <div className="rounded-[22px] bg-white border border-black/[0.08] p-5">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
            Active Pipeline
          </div>
          <div className="mt-1.5 text-3xl font-bold tracking-tight text-[#1a1a1a] tabular-nums">
            {counts.active}
          </div>
        </div>
        <div className="rounded-[22px] bg-white border border-black/[0.08] p-5">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500">
            Completed
          </div>
          <div className="mt-1.5 text-3xl font-bold tracking-tight text-neutral-500 tabular-nums">
            {counts.completed}
          </div>
        </div>
      </div>

      {/* Search & Status Filter Strip */}
      <div className="rounded-[24px] bg-white border border-black/[0.08] p-4 sm:p-5 space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-neutral-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by REF ID, name, company, email, industry, or module..."
            className="w-full rounded-xl bg-[#f4f5f7] border border-black/[0.06] focus:border-black/25 pl-11 pr-4 py-2.5 text-sm text-[#1a1a1a] placeholder:text-neutral-500 focus:outline-none transition-colors"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["ALL", ...ALL_STATUSES] as const).map((st) => {
            const active = statusFilter === st;
            const n =
              st === "ALL"
                ? enquiries.length
                : enquiries.filter((e) => e.status === st).length;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1a1a1a] text-white font-semibold"
                    : "bg-[#f4f5f7] text-neutral-600 hover:bg-neutral-200 hover:text-[#1a1a1a]"
                }`}
              >
                {st} ({n})
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty State or Master-Detail Grid */}
      {filteredEnquiries.length === 0 ? (
        <div className="rounded-[28px] bg-white border border-black/[0.08] p-10 sm:p-14 text-center space-y-3">
          <p className="text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-400">
            // 0 RECORDS MATCHED
          </p>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1a1a1a]">
            {enquiries.length === 0
              ? "No enquiries submitted yet."
              : "No enquiries match your current filter."}
          </h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            {enquiries.length === 0
              ? "Project briefs submitted through the CMD intake form at /contact will appear here."
              : "Try clearing your search query or switching back to ALL statuses."}
          </p>
          {enquiries.length === 0 && (
            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#1a1a1a] text-white px-5 py-2.5 text-xs font-mono uppercase tracking-wider font-semibold hover:bg-black transition-colors"
              >
                <span>Open /contact form</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT: ENQUIRY LIST (5 COLS) */}
          <div className="lg:col-span-5 space-y-3">
            {filteredEnquiries.map((item) => {
              const isSelected = selectedEnquiry?.project_reference === item.project_reference;
              return (
                <button
                  key={item.project_reference}
                  type="button"
                  onClick={() => {
                    setSelectedRef(item.project_reference);
                    setConfirmDeleteRef(null);
                  }}
                  className={`w-full text-left rounded-[22px] border p-5 transition-all cursor-pointer ${
                    isSelected
                      ? "bg-[#141414] text-white border-[#141414] shadow-[0_14px_32px_rgba(0,0,0,0.14)]"
                      : "bg-white text-[#1a1a1a] border-black/[0.08] hover:border-black/25"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-[11px] font-mono font-bold ${
                        isSelected ? "text-neutral-300" : "text-neutral-500"
                      }`}
                    >
                      {item.project_reference}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono border ${
                        isSelected
                          ? "bg-white text-[#141414] border-white font-bold"
                          : getStatusBadgeClass(item.status)
                      }`}
                    >
                      {item.status}
                    </span>
                  </div>

                  <div className="font-bold text-lg tracking-tight truncate">
                    {item.company}
                  </div>
                  <div
                    className={`text-xs mt-0.5 truncate ${
                      isSelected ? "text-neutral-300" : "text-neutral-600"
                    }`}
                  >
                    {item.name} · {item.industry}
                  </div>

                  <div
                    className={`mt-3 pt-3 border-t flex items-center justify-between text-[11px] font-mono ${
                      isSelected
                        ? "border-white/10 text-neutral-400"
                        : "border-black/[0.06] text-neutral-500"
                    }`}
                  >
                    <span>{item.timeline}</span>
                    <span>{formatDate(item.created_at)}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* RIGHT: DOSSIER INSPECTOR (7 COLS) */}
          {selectedEnquiry && (
            <div className="lg:col-span-7 lg:sticky lg:top-24 rounded-[28px] bg-white border border-black/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.05)] p-6 sm:p-8 space-y-6">
              {/* Dossier Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-black/[0.08]">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-1 rounded-full bg-[#eef0f2] text-[11px] font-mono font-bold text-[#1a1a1a]">
                      {selectedEnquiry.project_reference}
                    </span>
                    <span className="text-[11px] font-mono text-neutral-500">
                      {formatDate(selectedEnquiry.created_at)}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1a1a1a]">
                    {selectedEnquiry.company}
                  </h2>
                  <p className="text-sm text-neutral-600 mt-0.5">
                    {selectedEnquiry.name} · {selectedEnquiry.industry}
                  </p>
                </div>

                {/* Delete with 2-click confirm */}
                <div>
                  {confirmDeleteRef === selectedEnquiry.project_reference ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(selectedEnquiry.project_reference)}
                        disabled={deletingRef === selectedEnquiry.project_reference}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-700 text-white px-3 py-2 text-[11px] font-mono font-bold cursor-pointer"
                      >
                        {deletingRef === selectedEnquiry.project_reference
                          ? "Deleting..."
                          : "Confirm Delete"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteRef(null)}
                        className="rounded-xl bg-[#eef0f2] px-3 py-2 text-[11px] font-mono text-neutral-700 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteRef(selectedEnquiry.project_reference)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.08] hover:border-red-300 hover:text-red-700 px-3 py-2 text-[11px] font-mono text-neutral-500 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Status Pipeline */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                  // Pipeline Status
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_STATUSES.map((st) => {
                    const active = selectedEnquiry.status === st;
                    const busy = updatingStatusRef === selectedEnquiry.project_reference;
                    return (
                      <button
                        key={st}
                        type="button"
                        disabled={busy || active}
                        onClick={() =>
                          handleStatusChange(selectedEnquiry.project_reference, st)
                        }
                        className={`px-3 py-1.5 rounded-lg text-[11px] font-mono border transition-colors ${
                          active
                            ? "bg-[#1a1a1a] text-white border-[#1a1a1a] font-bold"
                            : "bg-[#f8f9fa] text-neutral-600 border-black/[0.08] hover:border-black/25 hover:text-[#1a1a1a] cursor-pointer"
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Direct Contact Channels */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={`mailto:${selectedEnquiry.email}`}
                  className="flex items-center justify-between rounded-xl bg-[#f4f5f7] hover:bg-[#1a1a1a] hover:text-white px-4 py-3 text-xs font-mono text-[#1a1a1a] transition-colors group"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{selectedEnquiry.email}</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                </a>

                {formatWhatsAppUrl(selectedEnquiry.phone) ? (
                  <a
                    href={formatWhatsAppUrl(selectedEnquiry.phone) || undefined}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl bg-[#f4f5f7] hover:bg-[#1a1a1a] hover:text-white px-4 py-3 text-xs font-mono text-[#1a1a1a] transition-colors group"
                  >
                    <span className="inline-flex items-center gap-2 truncate">
                      <MessageSquare className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{selectedEnquiry.phone}</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                ) : (
                  <div className="flex items-center rounded-xl bg-[#f4f5f7] px-4 py-3 text-xs font-mono text-neutral-700">
                    {selectedEnquiry.phone}
                  </div>
                )}
              </div>

              {/* Problem Description & Workflow */}
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#f8f9fa] border border-black/[0.06] p-4 space-y-2">
                  <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                    // Operational Problem
                  </div>
                  <p className="text-sm text-[#1a1a1a] leading-relaxed whitespace-pre-wrap">
                    {selectedEnquiry.problem}
                  </p>
                  {selectedEnquiry.problem_categories.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-1.5">
                      {selectedEnquiry.problem_categories.map((cat) => (
                        <span
                          key={cat}
                          className="px-2.5 py-0.5 rounded-full bg-white border border-black/[0.08] text-[10px] font-mono text-neutral-600"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {selectedEnquiry.current_workflow && (
                  <div className="rounded-2xl bg-[#f8f9fa] border border-black/[0.06] p-4 space-y-1.5">
                    <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                      // Current Workflow
                    </div>
                    <p className="text-sm text-neutral-700 leading-relaxed">
                      {selectedEnquiry.current_workflow}
                    </p>
                  </div>
                )}
              </div>

              {/* Architecture & Scope Matrix */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                <div className="rounded-xl bg-[#f8f9fa] border border-black/[0.06] p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                    Stage
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#1a1a1a]">
                    {selectedEnquiry.project_stage}
                  </div>
                </div>
                <div className="rounded-xl bg-[#f8f9fa] border border-black/[0.06] p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                    Timeline
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#1a1a1a]">
                    {selectedEnquiry.timeline}
                  </div>
                </div>
                <div className="rounded-xl bg-[#f8f9fa] border border-black/[0.06] p-3.5">
                  <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-neutral-500">
                    Budget
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#1a1a1a]">
                    {selectedEnquiry.budget || "Not specified"}
                  </div>
                </div>
              </div>

              {/* Selected System Modules */}
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-neutral-500 font-semibold">
                  // Requested System Modules
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedEnquiry.system_types.map((mod) => (
                    <span
                      key={mod}
                      className="px-3 py-1.5 rounded-xl bg-[#141414] text-white text-[11px] font-mono font-semibold"
                    >
                      {mod}
                    </span>
                  ))}
                </div>
              </div>

              {/* Website & Notes */}
              {(safeWebsiteUrl(selectedEnquiry.website) || selectedEnquiry.additional_notes) && (
                <div className="pt-4 border-t border-black/[0.08] space-y-2 text-xs text-neutral-600">
                  {safeWebsiteUrl(selectedEnquiry.website) && (
                    <div>
                      <span className="font-mono text-neutral-400">WEBSITE: </span>
                      <a
                        href={safeWebsiteUrl(selectedEnquiry.website) || undefined}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-[#1a1a1a] hover:text-black"
                      >
                        {selectedEnquiry.website}
                      </a>
                    </div>
                  )}
                  {selectedEnquiry.additional_notes && (
                    <div>
                      <span className="font-mono text-neutral-400">NOTES: </span>
                      <span>{selectedEnquiry.additional_notes}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
