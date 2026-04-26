"use client"
import { useState } from "react";
import { Search, Check, X, Info, ChevronLeft, ChevronRight } from "lucide-react";
import { Input } from "@/app/components/ui/input";
import { Button } from "@/app/components/ui/button";
import { Badge } from "@/app/components/ui/badge";
import AdminShell from "../../admin-shell";



type Risk = "low" | "med" | "high";
type Seller = {
  id: string;
  name: string;
  nyscId: string;
  phone: string;
  submitted: string;
  ago: string;
  risk: Risk;
  matchScore: number;
};

const initialSellers: Seller[] = [
  {
    id: "s1",
    name: "Chidinma Okafor",
    nyscId: "LA/24F/5210",
    phone: "+234 801 234 5678",
    submitted: "Today, 10:24 AM",
    ago: "2 hours ago",
    risk: "low",
    matchScore: 94,
  },
  {
    id: "s2",
    name: "Tunde Bakare",
    nyscId: "LA/24F/4892",
    phone: "+234 802 998 1122",
    submitted: "Today, 09:15 AM",
    ago: "3 hours ago",
    risk: "med",
    matchScore: 78,
  },
  {
    id: "s3",
    name: "Ibrahim Musa",
    nyscId: "AB/24F/1129",
    phone: "+234 803 776 8090",
    submitted: "Yesterday, 16:45",
    ago: "1 day ago",
    risk: "high",
    matchScore: 41,
  },
  {
    id: "s4",
    name: "Aisha Bello",
    nyscId: "FC/24F/8331",
    phone: "+234 804 221 6645",
    submitted: "Yesterday, 14:20",
    ago: "1 day ago",
    risk: "low",
    matchScore: 91,
  },
];

const riskTone: Record<Risk, string> = {
  low: "bg-primary/15 text-primary",
  med: "bg-warning/15 text-[oklch(0.55_0.15_75)]",
  high: "bg-destructive/15 text-destructive",
};

export default function VerificationClient() {
  const [sellers, setSellers] = useState(initialSellers);
  const [selectedId, setSelectedId] = useState<string>(initialSellers[0].id);
  const selected = sellers.find((s) => s.id === selectedId);

  const act = (id: string, _action: "approve" | "reject") => {
    setSellers((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (next.length && id === selectedId) setSelectedId(next[0].id);
      return next;
    });
  };

  return (
    <AdminShell
      title="Verification Queue"
      description="Review and process seller onboarding requests."
    >
      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <select className="px-3 text-xs border h-9 rounded-xl border-border bg-card">
          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>
        </select>
        <select className="px-3 text-xs border h-9 rounded-xl border-border bg-card">
          <option>Any Risk</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
        </select>
        <select className="px-3 text-xs border h-9 rounded-xl border-border bg-card">
          <option>Today</option>
          <option>This Week</option>
          <option>All Time</option>
        </select>
        <div className="relative w-full max-w-xs ml-auto">
          <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search ID, Name, NYSC No…"
            className="text-xs h-9 rounded-xl border-border bg-card pl-9"
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-[1.6fr_1fr]">
        {/* Table */}
        <div className="rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/30 text-left text-[10px] uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Seller Details</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                  <th className="px-4 py-3 font-semibold">Risk Score</th>
                  <th className="px-4 py-3 font-semibold">Action</th>
                </tr>
              </thead>
              <tbody>
                {sellers.map((s) => (
                  <tr
                    key={s.id}
                    onClick={() => setSelectedId(s.id)}
                    className={`cursor-pointer border-b border-border last:border-0 transition ${
                      s.id === selectedId ? "bg-muted/40" : "hover:bg-muted/20"
                    }`}
                  >
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full shrink-0 bg-gradient-to-br from-primary to-primary-glow" />
                        <div className="min-w-0">
                          <div className="font-semibold truncate">{s.name}</div>
                          <div className="truncate text-[10px] text-muted-foreground">
                            {s.nyscId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">
                      <div>{s.submitted}</div>
                      <div className="text-[10px]">{s.ago}</div>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="secondary"
                        className={`rounded-full px-2 py-0.5 text-[10px] font-medium uppercase ${riskTone[s.risk]}`}
                      >
                        {s.risk}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedId(s.id);
                        }}
                        className="text-xs font-semibold text-primary hover:underline"
                      >
                        Review
                      </button>
                    </td>
                  </tr>
                ))}
                {sellers.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-4 py-10 text-center text-muted-foreground">
                      Queue cleared 🎉
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between border-t border-border px-4 py-3 text-[11px] text-muted-foreground">
            <span>Showing 1-{sellers.length} of 12 pending</span>
            <div className="flex gap-1">
              <Button variant="outline" size="icon" className="rounded-lg h-7 w-7">
                <ChevronLeft className="h-3.5 w-3.5" />
              </Button>
              <Button variant="outline" size="icon" className="rounded-lg h-7 w-7">
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Review panel */}
        {selected ? (
          <aside className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold">Review Application</h2>
              <Badge
                variant="secondary"
                className="rounded-full bg-warning/15 px-2 py-0.5 text-[10px] text-[oklch(0.55_0.15_75)]"
              >
                Pending
              </Badge>
            </div>
            <p className="mt-0.5 text-[10px] text-muted-foreground">Reg ID: #VRF-23801</p>

            <div className="flex items-center gap-3 p-3 mt-4 border rounded-xl border-border">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow" />
              <div className="min-w-0">
                <div className="text-sm font-semibold truncate">{selected.name}</div>
                <div className="text-[10px] text-muted-foreground">{selected.nyscId}</div>
                <div className="text-[10px] text-muted-foreground">{selected.phone}</div>
              </div>
            </div>

            <div className="mt-4">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                Identity Match
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                <div className="border aspect-square rounded-xl border-border bg-gradient-to-br from-muted to-muted/50" />
                <div className="border aspect-square rounded-xl border-border bg-gradient-to-br from-muted to-muted/50" />
              </div>
              <div className="flex items-center justify-between px-3 py-2 mt-3 rounded-xl bg-primary/10">
                <span className="text-[11px] font-medium text-primary">System Match Confidence</span>
                <span className="text-sm font-bold text-primary">{selected.matchScore}%</span>
              </div>
            </div>

            <Button
              onClick={() => act(selected.id, "approve")}
              className="w-full h-10 mt-5 rounded-xl bg-foreground text-background hover:bg-foreground/90"
            >
              <Check className="w-4 h-4 mr-1" /> Approve Seller
            </Button>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <Button variant="outline" className="text-xs h-9 rounded-xl">
                <Info className="mr-1 h-3.5 w-3.5" /> Request Info
              </Button>
              <Button
                onClick={() => act(selected.id, "reject")}
                variant="outline"
                className="text-xs h-9 rounded-xl border-destructive/40 text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <X className="mr-1 h-3.5 w-3.5" /> Reject
              </Button>
            </div>
          </aside>
        ) : (
          <aside className="flex items-center justify-center rounded-2xl border border-dashed border-border bg-card p-10 text-center text-xs text-muted-foreground shadow-[var(--shadow-card)]">
            Select a seller to review.
          </aside>
        )}
      </div>
    </AdminShell>
  );
}
