"use client";
import {
  ArrowLeft,
  Plus,
  Filter,
  Search,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Clock,
  XCircle,
} from "lucide-react";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import laptop from "@/app/assets/product-laptop.jpg";
import headphones from "@/app/assets/product-headphones.jpg";
import watch from "@/app/assets/product-watch.jpg";
import chair from "@/app/assets/product-chair.jpg";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { ROUTES } from "@/app/lib/routes";

type Status = "active" | "pending" | "rejected" | "sold";

const listings: Array<{
  id: string;
  title: string;
  category: string;
  posted: string;
  price: string;
  status: Status;
  img: string | StaticImageData;
  issue?: string;
}> = [
  {
    id: "1",
    title: "Fairly Used HP Laptop, 8GB RAM",
    category: "Electronics & Gadgets · Fairly Used",
    posted: "Posted: Oct 22, 2025",
    price: "₦52,000",
    status: "active",
    img: laptop,
  },
  {
    id: "2",
    title: "Medical Textbooks Bundle",
    category: "Books & Stationery · Like New",
    posted: "Posted: Oct 20, 2025",
    price: "₦15,000",
    status: "pending",
    img: headphones,
  },
  {
    id: "3",
    title: "iPhone 12 Pro Max",
    category: "Electronics & Gadgets · Fairly Used",
    posted: "Posted: Oct 18, 2025",
    price: "₦240,000",
    status: "rejected",
    img: watch,
    issue:
      "Compliance Issue: Unclear Photos. The photos provided are too blurry to verify the condition of the item. Please upload clear, well-lit photos showing the actual item, including any flaws.",
  },
  {
    id: "4",
    title: "Complete NYSC Khaki Set",
    category: "Fashion & Clothing · Like New",
    posted: "Posted: Oct 15, 2025",
    price: "₦8,500",
    status: "sold",
    img: chair,
  },
];

const stats = [
  {
    label: "Total Listings",
    value: 12,
    color: "text-foreground",
    icon: Filter,
  },
  { label: "Active", value: 8, color: "text-primary", icon: CheckCircle2 },
  {
    label: "Pending Review",
    value: 3,
    color: "text-[oklch(0.65_0.17_75)]",
    icon: Clock,
  },
  { label: "Rejected", value: 1, color: "text-destructive", icon: XCircle },
];

function statusBadge(status: Status) {
  const map = {
    active: {
      label: "Active",
      cls: "bg-primary/15 text-primary",
    },
    pending: {
      label: "Pending",
      cls: "bg-warning/15 text-[oklch(0.55_0.15_75)]",
    },
    rejected: {
      label: "Rejected",
      cls: "bg-destructive/15 text-destructive",
    },
    sold: {
      label: "Sold",
      cls: "bg-muted text-muted-foreground",
    },
  } as const;
  const s = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${s.cls}`}
    >
      {s.label}
    </span>
  );
}

export default function ManageListingClient() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <Link
            href={ROUTES.SELLER_DASHBOARD.MANAGE_LISTING}
            className="inline-flex items-center gap-1 text-xs font-medium text-muted-foreground hover:text-primary"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Dashboard
          </Link>

          <div className="flex flex-col gap-3 mt-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Manage Listings
              </h1>
              <p className="text-sm text-muted-foreground">
                View, edit, and track the status of all your items.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="h-10 rounded-xl">
                <Filter className="w-4 h-4" /> Filter
              </Button>
              <Button
                asChild
                className="h-10 rounded-xl bg-foreground text-background hover:bg-foreground/90"
              >
                <Link href={ROUTES.SELLER_DASHBOARD.CREATE_LISTING}>
                  <Plus className="w-4 h-4" /> New Listing
                </Link>
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mt-5 sm:grid-cols-4">
            {stats.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {s.label}
                    </span>
                    <Icon className={`h-3.5 w-3.5 ${s.color}`} />
                  </div>
                  <div className={`mt-1 text-2xl font-bold ${s.color}`}>
                    {s.value}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Toolbar */}
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 text-xs">
              <label className="inline-flex items-center gap-2 font-medium">
                <input
                  type="checkbox"
                  className="h-3.5 w-3.5 rounded border-border"
                />{" "}
                Select All
              </label>
              <button className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] hover:border-primary/40">
                <span className="opacity-60">⏸</span> Pause
              </button>
              <button className="inline-flex items-center gap-1 rounded-lg border border-border px-2.5 py-1 text-[11px] text-destructive hover:border-destructive/40">
                <Trash2 className="w-3 h-3" /> Delete
              </button>
            </div>
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search listings…"
                className="text-xs rounded-lg h-9 border-border bg-background pl-9"
              />
            </div>
          </div>

          {/* Listings table */}
          <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="hidden grid-cols-[auto_2fr_1fr_1fr_auto] items-center gap-4 border-b border-border bg-muted/30 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:grid">
              <span className="w-4" />
              <span>Item Details</span>
              <span>Price</span>
              <span>Status</span>
              <span>Actions</span>
            </div>

            <ul className="divide-y divide-border">
              {listings.map((l) => (
                <li
                  key={l.id}
                  className={l.status === "rejected" ? "bg-destructive/5" : ""}
                >
                  <div className="grid grid-cols-1 items-center gap-3 px-4 py-3 sm:grid-cols-[auto_2fr_1fr_1fr_auto] sm:gap-4">
                    <input
                      type="checkbox"
                      className="hidden h-3.5 w-3.5 rounded border-border sm:block"
                    />
                    <div className="flex items-center gap-3">
                      <Image
                        src={l.img}
                        alt={l.title}
                        className="object-cover w-12 h-12 rounded-lg"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-semibold truncate">
                          {l.title}
                        </div>
                        <div className="truncate text-[11px] text-muted-foreground">
                          {l.category}
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          {l.posted}
                        </div>
                      </div>
                    </div>
                    <div className="text-sm font-semibold">{l.price}</div>
                    <div>{statusBadge(l.status)}</div>
                    <div className="flex items-center gap-2">
                      {l.status === "rejected" ? (
                        <>
                          <Button
                            size="sm"
                            className="h-8 rounded-lg bg-primary text-primary-foreground"
                          >
                            Fix & Resubmit
                          </Button>
                          <button className="text-destructive hover:opacity-80">
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </>
                      ) : l.status === "sold" ? (
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-8 rounded-lg"
                        >
                          Relist
                        </Button>
                      ) : (
                        <>
                          <Button
                            size="sm"
                            variant="outline"
                            className="h-8 rounded-lg"
                          >
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            className="h-8 rounded-lg bg-foreground text-background hover:bg-foreground/90"
                          >
                            Mark Sold
                          </Button>
                        </>
                      )}
                    </div>
                  </div>

                  {l.issue && (
                    <div className="flex items-start gap-2 p-3 mx-4 mb-3 border rounded-xl border-destructive/30 bg-destructive/10">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                      <div className="text-[11px] leading-relaxed text-muted-foreground">
                        <span className="font-semibold text-destructive">
                          {l.issue}
                        </span>
                        <button className="mt-1 block text-[11px] font-medium text-primary hover:underline">
                          View Photo Guidelines →
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
