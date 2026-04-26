"use client"
import {
  AlertTriangle,
  CheckCircle2,
  Clock4,
  Flag,
  MoreHorizontal,
  Search,
  Sparkles,
  XCircle,
} from "lucide-react";

import { Badge } from "@/app/components/ui/badge";
import { Input } from "@/app/components/ui/input";
import AdminShell from "../../admin-shell";



const stats = [
  {
    label: "Pending Verifications",
    value: 12,
    delta: "+4 from yesterday",
    icon: Clock4,
    tone: "warning" as const,
  },
  {
    label: "Flagged Products",
    value: 5,
    delta: "Urgent review needed",
    icon: Flag,
    tone: "destructive" as const,
  },
  {
    label: "New Listings Today",
    value: 148,
    delta: "↑ 12% vs last week",
    icon: Sparkles,
    tone: "primary" as const,
  },
];

const moderationDays = [
  { d: "Mon", v: 60 },
  { d: "Tue", v: 80 },
  { d: "Wed", v: 100 },
  { d: "Thu", v: 70 },
  { d: "Fri", v: 130 },
  { d: "Sat", v: 95 },
  { d: "Sun", v: 110 },
];

const trust = [
  { label: "Verified Sellers", value: 85, color: "bg-primary" },
  { label: "Pending Review", value: 10, color: "bg-warning" },
  { label: "Rejected/Banned", value: 5, color: "bg-destructive" },
];

const auditLogs = [
  {
    id: "#AL-0184",
    date: "Oct 28, 2023 14:30",
    action: "Seller ID Verified",
    admin: "Emmanuel O.",
    status: "Completed",
    icon: CheckCircle2,
    statusTone: "primary" as const,
  },
  {
    id: "#AL-0183",
    date: "Oct 28, 2023 13:15",
    action: "Product Listing Rejected",
    admin: "System Auto",
    status: "Flagged",
    icon: XCircle,
    statusTone: "destructive" as const,
  },
  {
    id: "#AL-0182",
    date: "Oct 28, 2023 11:05",
    action: "New Admin Added",
    admin: "Super Admin",
    status: "Pending Setup",
    icon: AlertTriangle,
    statusTone: "warning" as const,
  },
];

export default function OverviewClient() {
  const max = Math.max(...moderationDays.map((d) => d.v));
  const total = trust.reduce((s, t) => s + t.value, 0);
  let cumulative = 0;
  const ringSegments = trust.map((t) => {
    const start = (cumulative / total) * 360;
    cumulative += t.value;
    const end = (cumulative / total) * 360;
    return { ...t, start, end };
  });

  return (
    <AdminShell
      title="Admin Overview"
      description="Monitor platform health, trust metrics, and moderation queues."
    >
      {/* Search */}
      <div className="flex justify-end mb-5">
        <div className="relative w-full max-w-xs">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search logs, users…"
            className="text-xs h-9 rounded-xl border-border bg-card pl-9"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {stats.map((s) => {
          const Icon = s.icon;
          const toneBg =
            s.tone === "warning"
              ? "bg-warning/15 text-warning"
              : s.tone === "destructive"
                ? "bg-destructive/15 text-destructive"
                : "bg-primary/15 text-primary";
          const toneText =
            s.tone === "warning"
              ? "text-[oklch(0.55_0.15_75)]"
              : s.tone === "destructive"
                ? "text-destructive"
                : "text-primary";
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs font-medium text-muted-foreground">{s.label}</div>
                  <div className="mt-2 text-3xl font-bold">{s.value}</div>
                </div>
                <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${toneBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className={`mt-3 text-[11px] font-medium ${toneText}`}>{s.delta}</div>
            </div>
          );
        })}
      </div>

      {/* Charts row */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.5fr_1fr]">
        <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-semibold">Moderation Activity</h2>
              <p className="text-xs text-muted-foreground">Listings reviewed per day</p>
            </div>
            <select className="h-8 px-2 text-xs border rounded-lg border-border bg-background">
              <option>This Week</option>
              <option>Last Week</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="flex items-end h-56 gap-3 pb-2 mt-6 border-b border-border">
            {moderationDays.map((d) => (
              <div key={d.d} className="flex flex-col items-center flex-1 gap-2">
                <div
                  className="w-full transition-all rounded-t-md bg-foreground/85 hover:bg-foreground"
                  style={{ height: `${(d.v / max) * 100}%` }}
                  title={`${d.v} listings`}
                />
                <span className="text-[10px] text-muted-foreground">{d.d}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">User Trust Status</h2>
            <button className="text-muted-foreground hover:text-foreground">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <div className="flex items-center justify-center mt-4">
            <div
              className="relative w-40 h-40 rounded-full"
              style={{
                background: `conic-gradient(${ringSegments
                  .map(
                    (r) =>
                      `var(${r.color === "bg-primary" ? "--primary" : r.color === "bg-warning" ? "--warning" : "--destructive"}) ${r.start}deg ${r.end}deg`,
                  )
                  .join(", ")})`,
              }}
            >
              <div className="absolute flex flex-col items-center justify-center rounded-full inset-4 bg-card">
                <span className="text-[10px] text-muted-foreground">Total</span>
                <span className="text-xl font-bold">{total}%</span>
              </div>
            </div>
          </div>
          <ul className="mt-4 space-y-2">
            {trust.map((t) => (
              <li key={t.label} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-sm ${t.color}`} />
                  <span>{t.label}</span>
                </span>
                <span className="font-semibold">{t.value}%</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Audit Logs */}
      <div className="mt-5 rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="text-base font-semibold">Recent Audit Logs</h2>
          <button className="text-xs font-semibold text-primary hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                <th className="px-5 py-3 font-semibold">Log ID</th>
                <th className="px-5 py-3 font-semibold">Date & Time</th>
                <th className="px-5 py-3 font-semibold">Action</th>
                <th className="px-5 py-3 font-semibold">Admin</th>
                <th className="px-5 py-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => {
                const Icon = log.icon;
                const tone =
                  log.statusTone === "primary"
                    ? "bg-primary/15 text-primary"
                    : log.statusTone === "destructive"
                      ? "bg-destructive/15 text-destructive"
                      : "bg-warning/15 text-[oklch(0.55_0.15_75)]";
                return (
                  <tr key={log.id} className="border-b border-border last:border-0">
                    <td className="px-5 py-3 font-mono text-muted-foreground">{log.id}</td>
                    <td className="px-5 py-3 text-muted-foreground">{log.date}</td>
                    <td className="px-5 py-3 font-medium">{log.action}</td>
                    <td className="px-5 py-3 text-muted-foreground">{log.admin}</td>
                    <td className="px-5 py-3">
                      <Badge
                        variant="secondary"
                        className={`gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${tone}`}
                      >
                        <Icon className="w-3 h-3" />
                        {log.status}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
