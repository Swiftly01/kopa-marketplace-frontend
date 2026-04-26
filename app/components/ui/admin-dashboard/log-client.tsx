"use client"
import { useMemo, useState } from "react";
import {
  FileText,
  Search,
  Download,
  ShieldCheck,
  ShieldAlert,
  Ban,
  CheckCircle2,
  XCircle,
  PackageSearch,
  UserCog,
  LogIn,
  Settings,
  Clock,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import AdminShell from "@/app/components/admin-shell";



type LogSeverity = "info" | "success" | "warning" | "critical";
type LogCategory = "auth" | "verification" | "moderation" | "user" | "system";

type AuditLog = {
  id: string;
  timestamp: string; // ISO
  actor: string;
  actorRole: "admin" | "system" | "moderator";
  action: string;
  target: string;
  category: LogCategory;
  severity: LogSeverity;
  ip: string;
};

const LOGS: AuditLog[] = [
  { id: "log_8821", timestamp: "2026-04-25T09:42:11Z", actor: "Tunde Bello", actorRole: "admin", action: "Approved seller verification", target: "Amaka Eze (u_1025)", category: "verification", severity: "success", ip: "102.89.41.12" },
  { id: "log_8820", timestamp: "2026-04-25T09:31:08Z", actor: "Tunde Bello", actorRole: "admin", action: "Suspended account", target: "Samuel A. (u_1028)", category: "user", severity: "warning", ip: "102.89.41.12" },
  { id: "log_8819", timestamp: "2026-04-25T08:55:42Z", actor: "System", actorRole: "system", action: "Auto-flagged listing for review", target: "iPhone 13 Pro Max (lst_4421)", category: "moderation", severity: "warning", ip: "—" },
  { id: "log_8818", timestamp: "2026-04-25T08:14:09Z", actor: "Joy Ade", actorRole: "moderator", action: "Removed counterfeit listing", target: "Apple AirPods Pro (lst_4407)", category: "moderation", severity: "critical", ip: "197.210.52.88" },
  { id: "log_8817", timestamp: "2026-04-25T07:48:33Z", actor: "Tunde Bello", actorRole: "admin", action: "Permanently banned user", target: "Ifeanyi K. (u_1030)", category: "user", severity: "critical", ip: "102.89.41.12" },
  { id: "log_8816", timestamp: "2026-04-25T07:12:51Z", actor: "System", actorRole: "system", action: "Bulk verification ID match completed", target: "12 pending sellers", category: "verification", severity: "info", ip: "—" },
  { id: "log_8815", timestamp: "2026-04-24T23:04:17Z", actor: "Joy Ade", actorRole: "moderator", action: "Approved product listing", target: "MacBook Pro M1 (lst_4395)", category: "moderation", severity: "success", ip: "197.210.52.88" },
  { id: "log_8814", timestamp: "2026-04-24T22:51:02Z", actor: "Tunde Bello", actorRole: "admin", action: "Updated platform fee", target: "Settings · Commission tier", category: "system", severity: "info", ip: "102.89.41.12" },
  { id: "log_8813", timestamp: "2026-04-24T19:33:40Z", actor: "Tunde Bello", actorRole: "admin", action: "Successful login", target: "Admin Console", category: "auth", severity: "info", ip: "102.89.41.12" },
  { id: "log_8812", timestamp: "2026-04-24T19:30:11Z", actor: "Unknown", actorRole: "system", action: "Failed login attempt", target: "admin@kopa.market", category: "auth", severity: "warning", ip: "45.227.255.41" },
];

const categoryMeta: Record<LogCategory, { label: string; icon: typeof FileText; tone: string }> = {
  auth: { label: "Auth", icon: LogIn, tone: "bg-blue-500/10 text-blue-600" },
  verification: { label: "Verification", icon: ShieldCheck, tone: "bg-primary/10 text-primary" },
  moderation: { label: "Moderation", icon: PackageSearch, tone: "bg-purple-500/10 text-purple-600" },
  user: { label: "User", icon: UserCog, tone: "bg-orange-500/10 text-orange-600" },
  system: { label: "System", icon: Settings, tone: "bg-muted text-foreground" },
};

const severityMeta: Record<LogSeverity, { icon: typeof CheckCircle2; tone: string; label: string }> = {
  info: { icon: FileText, tone: "text-muted-foreground bg-muted", label: "Info" },
  success: { icon: CheckCircle2, tone: "text-success bg-success/10", label: "Success" },
  warning: { icon: ShieldAlert, tone: "text-warning bg-warning/10", label: "Warning" },
  critical: { icon: Ban, tone: "text-destructive bg-destructive/10", label: "Critical" },
};

// Fixed reference time avoids SSR/client hydration mismatch
const NOW_REF = new Date("2026-04-25T10:00:00Z").getTime();

function formatRelative(iso: string) {
  const diff = NOW_REF - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}

export default function LogsClient() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<LogCategory | "all">("all");
  const [severity, setSeverity] = useState<LogSeverity | "all">("all");

  const filtered = useMemo(() => {
    return LOGS.filter((l) => {
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        l.actor.toLowerCase().includes(q) ||
        l.action.toLowerCase().includes(q) ||
        l.target.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q);
      const matchesCat = category === "all" || l.category === category;
      const matchesSev = severity === "all" || l.severity === severity;
      return matchesQuery && matchesCat && matchesSev;
    });
  }, [query, category, severity]);

  const counts = useMemo(
    () => ({
      total: LOGS.length,
      critical: LOGS.filter((l) => l.severity === "critical").length,
      warnings: LOGS.filter((l) => l.severity === "warning").length,
      today: LOGS.filter((l) => NOW_REF - new Date(l.timestamp).getTime() < 86_400_000).length,
    }),
    [],
  );

  const categoryFilters: { label: string; value: LogCategory | "all" }[] = [
    { label: "All", value: "all" },
    { label: "Auth", value: "auth" },
    { label: "Verification", value: "verification" },
    { label: "Moderation", value: "moderation" },
    { label: "User", value: "user" },
    { label: "System", value: "system" },
  ];

  return (
    <AdminShell
      title="Audit Logs"
      description="Trace every administrative and system action across Kopa Market."
    >
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Events (24h)", value: counts.today, icon: Clock, tone: "text-foreground" },
          { label: "Total Logged", value: counts.total, icon: FileText, tone: "text-muted-foreground" },
          { label: "Warnings", value: counts.warnings, icon: ShieldAlert, tone: "text-warning" },
          { label: "Critical", value: counts.critical, icon: XCircle, tone: "text-destructive" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
                <Icon className={`h-4 w-4 ${s.tone}`} />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="mt-5 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-card)] sm:p-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1 lg:max-w-md">
              <Search className="absolute w-4 h-4 -translate-y-1/2 pointer-events-none left-3 top-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search actor, action, or target..."
                className="pl-9"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "info", "success", "warning", "critical"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSeverity(s)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-medium capitalize transition ${
                    severity === s
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {s}
                </button>
              ))}
              <Button variant="outline" size="sm" className="gap-1.5">
                <Download className="w-4 h-4" />
                Export CSV
              </Button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-muted p-1">
            {categoryFilters.map((c) => (
              <button
                key={c.value}
                onClick={() => setCategory(c.value)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                  category === c.value
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <div className="mt-5 rounded-2xl border border-border bg-card p-2 shadow-[var(--shadow-card)] sm:p-4">
        <ol className="relative ml-2 border-l border-dashed border-border sm:ml-3">
          {filtered.map((log) => {
            const cat = categoryMeta[log.category];
            const sev = severityMeta[log.severity];
            const SevIcon = sev.icon;
            const CatIcon = cat.icon;
            return (
              <li key={log.id} className="py-3 ml-5 sm:ml-6">
                <span
                  className={`absolute -left-[13px] flex h-6 w-6 items-center justify-center rounded-full ring-4 ring-card sm:-left-[13px] ${sev.tone}`}
                >
                  <SevIcon className="w-3 h-3" />
                </span>
                <div className="flex flex-col gap-2 p-3 border rounded-xl border-border bg-background sm:flex-row sm:items-start sm:justify-between sm:p-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${cat.tone}`}
                      >
                        <CatIcon className="w-3 h-3" />
                        {cat.label}
                      </span>
                      <Badge variant="outline" className="text-[10px] font-mono">
                        {log.id}
                      </Badge>
                    </div>
                    <p className="mt-2 text-sm font-semibold text-foreground">{log.action}</p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      Target: <span className="font-medium text-foreground">{log.target}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
                      <span>
                        By <span className="font-medium text-foreground">{log.actor}</span>
                        <span className="ml-1 rounded bg-muted px-1.5 py-0.5 capitalize">
                          {log.actorRole}
                        </span>
                      </span>
                      <span>·</span>
                      <span>IP {log.ip}</span>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-medium text-foreground">{formatRelative(log.timestamp)}</p>
                    <p className="text-[11px] text-muted-foreground">
                      {new Date(log.timestamp).toLocaleString("en-US", {
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                        timeZone: "UTC",
                      })}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
          {filtered.length === 0 && (
            <li className="py-12 ml-5 text-sm text-center text-muted-foreground">
              No log entries match your filters.
            </li>
          )}
        </ol>
      </div>
    </AdminShell>
  );
}
