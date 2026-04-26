"use client"
import { useState } from "react";
import { Search, Flag, Ban, Check, AlertTriangle, X } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import AdminShell from "../../admin-shell";



const stats = [
  { label: "Pending Review", value: 24, delta: "↑ 12% vs last week", icon: AlertTriangle, tone: "warning" as const },
  { label: "Reported Items", value: 8, delta: "↑ 3% vs last week", icon: Flag, tone: "destructive" as const },
  { label: "Prohibited Matches", value: 3, delta: "Auto-flagged by system", icon: Ban, tone: "destructive" as const },
  { label: "Reviewed Today", value: 156, delta: "↑ 18% vs yesterday", icon: Check, tone: "primary" as const },
];

type Listing = {
  id: string;
  title: string;
  seller: string;
  category: string;
  price: string;
  status: "reported" | "flagged";
  reportedReason?: string;
  reportedBy?: string;
  reportedAt?: string;
};

const initialListings: Listing[] = [
  {
    id: "p1",
    title: "MacBook Pro 2019 (16-inch)",
    seller: "Tunde B.",
    category: "Electronics > Laptops",
    price: "₦850,000",
    status: "reported",
    reportedReason:
      "The seller asked me to pay before inspection and refused to meet at the designated safe zone.",
    reportedBy: "@MUSA-041",
    reportedAt: "Today, 10:30 AM",
  },
  {
    id: "p2",
    title: "NYSC Khaki Jacket",
    seller: "Aisha M.",
    category: "Clothing > Uniforms",
    price: "₦12,500",
    status: "flagged",
  },
];

const checklist = [
  { label: "Images are clear & authentic", checked: true },
  { label: "Not on Prohibited List", checked: true },
  { label: "Price is realistic", checked: true },
];

const statusTone: Record<Listing["status"], string> = {
  reported: "bg-destructive/15 text-destructive",
  flagged: "bg-warning/15 text-[oklch(0.55_0.15_75)]",
};

export default function ModerationClient() {
  const [listings, setListings] = useState(initialListings);
  const [selectedId, setSelectedId] = useState<string>(initialListings[0].id);
  const selected = listings.find((l) => l.id === selectedId);

  const act = (id: string, _action: "approve" | "edit" | "unlist" | "suspend") => {
    setListings((prev) => {
      const next = prev.filter((l) => l.id !== id);
      if (next.length && id === selectedId) setSelectedId(next[0].id);
      return next;
    });
  };

  return (
    <AdminShell
      title="Product Moderation"
      description="Review new listings, handle reports, and manage prohibited items."
    >
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          const toneBg =
            s.tone === "warning"
              ? "bg-warning/15 text-[oklch(0.55_0.15_75)]"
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
              className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] font-medium text-muted-foreground">{s.label}</div>
                  <div className="mt-1.5 text-2xl font-bold">{s.value}</div>
                </div>
                <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${toneBg}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div className={`mt-2 text-[10px] font-medium ${toneText}`}>{s.delta}</div>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 mt-5">
        <select className="px-3 text-xs border h-9 rounded-xl border-border bg-card">
          <option>All Categories</option>
          <option>Electronics</option>
          <option>Clothing</option>
          <option>Furniture</option>
        </select>
        <select className="px-3 text-xs border h-9 rounded-xl border-border bg-card">
          <option>Pending Review</option>
          <option>Reported</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <div className="relative w-full max-w-xs ml-auto">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search product, seller, ID…"
            className="text-xs h-9 rounded-xl border-border bg-card pl-9"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.6fr]">
        {/* Queue */}
        <div className="rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between px-4 py-3 border-b border-border">
            <h2 className="text-sm font-semibold">Review Queue</h2>
            <span className="text-[10px] text-muted-foreground">{listings.length} items</span>
          </div>
          <ul className="divide-y divide-border">
            {listings.map((l) => (
              <li
                key={l.id}
                onClick={() => setSelectedId(l.id)}
                className={`flex cursor-pointer items-start gap-3 px-4 py-3 transition ${
                  l.id === selectedId ? "bg-muted/40" : "hover:bg-muted/20"
                }`}
              >
                <div className="w-12 h-12 rounded-lg shrink-0 bg-gradient-to-br from-muted to-muted/50" />
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-semibold truncate">{l.title}</div>
                  <div className="truncate text-[10px] text-muted-foreground">
                    Seller: {l.seller}
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`rounded-full px-2 py-0.5 text-[10px] capitalize ${statusTone[l.status]}`}
                >
                  {l.status}
                </Badge>
              </li>
            ))}
            {listings.length === 0 && (
              <li className="px-4 py-10 text-xs text-center text-muted-foreground">
                Queue cleared 🎉
              </li>
            )}
          </ul>
        </div>

        {/* Detail */}
        {selected ? (
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-base font-semibold truncate">{selected.title}</h2>
                <p className="text-[11px] text-muted-foreground">Category: {selected.category}</p>
              </div>
              <div className="text-right">
                <div className="text-base font-bold">{selected.price}</div>
                <div className="text-[10px] text-muted-foreground">#PRD-{selected.id}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Product Media
              </div>
              {selected.status === "reported" && (
                <div className="p-3 mt-2 border rounded-xl border-warning/30 bg-warning/10">
                  <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[oklch(0.55_0.15_75)]">
                    <AlertTriangle className="h-3.5 w-3.5" /> Reported by User
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
                    &quot; {selected.reportedReason} &quot;
                  </p>
                  <p className="mt-1 text-[10px] text-muted-foreground">
                    Reported: {selected.reportedAt} · Reporter: {selected.reportedBy}
                  </p>
                </div>
              )}
              <div className="grid grid-cols-3 gap-2 mt-2">
                <div className="col-span-3 aspect-video rounded-xl bg-gradient-to-br from-muted to-muted/50" />
                <div className="rounded-lg aspect-square bg-gradient-to-br from-muted to-muted/50" />
                <div className="rounded-lg aspect-square bg-gradient-to-br from-muted to-muted/50" />
                <div className="rounded-lg aspect-square bg-gradient-to-br from-muted to-muted/50" />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 mt-4 lg:grid-cols-2">
              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Description
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  Clean MacBook Pro 2019, 16-inch. Core i7, 16GB RAM, 512GB SSD. Battery cycle count
                  is 245. Comes with original charger. Minor scratch on the bottom casing,
                  otherwise perfect condition. Price is slightly negotiable. Location is Ikeja.
                </p>
                <div className="flex items-center gap-2 p-2 mt-3 border rounded-xl border-border">
                  <div className="rounded-full h-7 w-7 bg-gradient-to-br from-primary to-primary-glow" />
                  <div className="min-w-0 text-[11px]">
                    <div className="font-semibold">{selected.seller}</div>
                    <div className="text-[10px] text-muted-foreground">Joined Mar 2023</div>
                  </div>
                  <Check className="ml-auto h-3.5 w-3.5 text-primary" />
                </div>
              </div>

              <div>
                <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Compliance Checklist
                </div>
                <ul className="mt-2 space-y-2">
                  {checklist.map((c) => (
                    <li
                      key={c.label}
                      className="flex items-center justify-between px-3 py-2 text-xs border rounded-xl border-border"
                    >
                      <span>{c.label}</span>
                      <span className="flex items-center justify-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                        <Check className="w-3 h-3" />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-4 mt-5 border-t border-border">
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => act(selected.id, "unlist")}
                  variant="outline"
                  className="text-xs h-9 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
                >
                  <X className="mr-1 h-3.5 w-3.5" /> Unlist Product
                </Button>
                <Button
                  onClick={() => act(selected.id, "edit")}
                  variant="outline"
                  className="h-9 rounded-xl border-warning/40 text-xs text-[oklch(0.55_0.15_75)] hover:bg-warning/10"
                >
                  Edit Required
                </Button>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  onClick={() => act(selected.id, "suspend")}
                  variant="outline"
                  className="text-xs h-9 rounded-xl"
                >
                  Suspend Seller
                </Button>
                <Button
                  onClick={() => act(selected.id, "approve")}
                  className="h-9 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Check className="mr-1 h-3.5 w-3.5" /> Approve Listing
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-2xl border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground shadow-[var(--shadow-card)]">
            Select a listing to review.
          </div>
        )}
      </div>
    </AdminShell>
  );
}
