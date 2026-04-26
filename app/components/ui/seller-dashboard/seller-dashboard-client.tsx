
"use client";
import {
  AlertTriangle,
  Plus,
  ArrowRight,
  Eye,
  MessageCircle,
  Check,
  Circle,
  ChevronRight,
  Camera,
  BookOpen,
} from "lucide-react";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import { Button } from "@/app/components/ui/button";
import Link from "next/link";

const checklist = [
  {
    label: "Create Account",
    desc: "Basic profile setup completed.",
    status: "done",
  },
  {
    label: "ID Verification",
    desc: "Awaiting admin approval.",
    status: "current",
  },
  {
    label: "Complete Profile",
    desc: "Add bio and profile picture.",
    status: "todo",
  },
  {
    label: "Add Pickup Location",
    desc: "Specify where buyers can meet you.",
    status: "todo",
  },
];

export default function SellerDashboardClient() {
   return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Verification banner */}
          <div className="flex flex-col gap-3 p-4 border rounded-2xl border-warning/40 bg-warning/10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-warning/20 text-[oklch(0.55_0.15_75)]">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <div className="text-sm font-semibold">
                  Verification Pending
                </div>
                <p className="text-xs text-muted-foreground">
                  Your ID and face scan are currently under review by our admin
                  team. You can still prepare your listings in the meantime.
                </p>
              </div>
            </div>
            <Button
              variant="outline"
              className="text-xs rounded-lg h-9 sm:w-auto"
            >
              Check Status
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_320px]">
            <div className="space-y-6">
              {/* Action tiles */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Link
                  href="/dashboard/create-listing"
                  className="group rounded-2xl border border-border bg-card p-5 shadow-(--shadow-card) transition hover:border-primary/40 hover:shadow-(--shadow-elevated)"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-foreground text-background">
                    <Plus className="w-5 h-5" />
                  </div>
                  <div className="mt-3 text-base font-semibold">
                    Create Listing
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Add a new item to your store. Photos, price, and
                    description.
                  </p>
                  <span className="inline-flex items-center gap-1 mt-4 text-xs font-semibold text-primary">
                    Get Started <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>

                <Link
                  href="/dashboard/manage-listings"
                  className="group rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] transition hover:border-primary/40 hover:shadow-[var(--shadow-elevated)]"
                >
                  <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-muted text-foreground">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div className="mt-3 text-base font-semibold">
                    Manage Listings
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Edit prices, update stock, or mark items as sold.
                  </p>
                  <span className="inline-flex items-center gap-1 mt-4 text-xs font-semibold text-primary">
                    View All <ArrowRight className="w-3 h-3" /> 0 Active
                  </span>
                </Link>
              </div>

              {/* Performance */}
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-semibold">
                      Listing Performance
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      Track views and engagement over the last 30 days.
                    </p>
                  </div>
                  <select className="h-8 px-2 text-xs border rounded-lg border-border bg-background">
                    <option>Last 30 Days</option>
                    <option>Last 7 Days</option>
                    <option>All Time</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-5">
                  <div className="p-4 border rounded-xl border-border bg-background">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        Total Views
                      </span>
                      <Eye className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="mt-2 text-2xl font-bold">0</div>
                    <div className="mt-1 text-[11px] text-primary">
                      ↑ 0% vs last month
                    </div>
                  </div>
                  <div className="p-4 border rounded-xl border-border bg-background">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        Chats Initiated
                      </span>
                      <MessageCircle className="h-3.5 w-3.5 text-muted-foreground" />
                    </div>
                    <div className="mt-2 text-2xl font-bold">0</div>
                    <div className="mt-1 text-[11px] text-primary">
                      ↑ 0% vs last month
                    </div>
                  </div>
                </div>

                {/* Empty chart */}
                <div className="h-48 mt-5 border border-dashed rounded-xl border-border bg-muted/30">
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <p className="text-xs text-muted-foreground">
                      No activity yet — your performance chart will appear here.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-5">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h3 className="text-sm font-semibold">Trust Checklist</h3>
                <p className="text-xs text-muted-foreground">
                  Complete these steps to boost your visibility and earn trust.
                </p>
                <ul className="mt-4 space-y-2">
                  {checklist.map((step) => (
                    <li
                      key={step.label}
                      className={`flex items-start gap-3 rounded-xl border p-3 ${
                        step.status === "current"
                          ? "border-warning/40 bg-warning/10"
                          : "border-border bg-background"
                      }`}
                    >
                      <div
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                          step.status === "done"
                            ? "bg-primary text-primary-foreground"
                            : step.status === "current"
                              ? "bg-warning/20 text-[oklch(0.55_0.15_75)]"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {step.status === "done" ? (
                          <Check className="w-3 h-3" />
                        ) : (
                          <Circle className="w-2 h-2 fill-current" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-xs font-semibold">
                          {step.label}
                        </div>
                        <p className="text-[11px] text-muted-foreground">
                          {step.desc}
                        </p>
                      </div>
                      <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                    </li>
                  ))}
                </ul>
              </div>

              <div className="overflow-hidden rounded-2xl bg-foreground text-background shadow-[var(--shadow-card)]">
                <div className="p-5">
                  <Camera className="w-5 h-5 text-background/80" />
                  <h3 className="mt-2 text-base font-bold">
                    Better Photos, Faster Sales
                  </h3>
                  <p className="mt-1 text-xs text-background/70">
                    Listings with 3+ high-quality photos sell 40% faster. Check
                    out our photo guide for tips.
                  </p>
                  <Button className="w-full mt-4 rounded-lg h-9 bg-background text-foreground hover:bg-background/90">
                    Read Guide
                  </Button>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
