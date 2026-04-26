"use client";
import { FiltersSidebar } from "@/app/components/filters-sidebar";
import { ProductCard, type Product } from "@/app/components/product-card";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Sheet, SheetContent, SheetTrigger } from "@/app/components/ui/sheet";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useState } from "react";

import watch from "@/app/assets/product-watch.jpg";
import clock from "@/app/assets/product-clock.jpg";
import chair from "@/app/assets/product-chair.jpg";
import headphones from "@/app/assets/product-headphones.jpg";

const categories = [
  "All Items",
  "Electronics",
  "Furniture",
  "Khakis & Kits",
  "Books",
  "Services",
];
const activeFilters = ["Lagos State", "Ikeja", "Verified Only"];

const products: Product[] = [
  {
    id: "1",
    title: "Apple Watch Series 7 (45mm) - Midnight…",
    price: "₦120k",
    image: watch,
    condition: "Used - Like New",
    location: "Ikeja, Lagos",
    distance: "2.5km away",
    seller: "David O.",
    joined: "Joined 2023",
  },
  {
    id: "2",
    title: 'Binatone 16" Standing Fan (Working perfectly)',
    price: "₦15k",
    image: clock,
    condition: "Used - Good",
    location: "Surulere",
    distance: "5.1km away",
    seller: "Sarah T.",
    joined: "Joined 2024",
  },
  {
    id: "3",
    title: "Vitafoam Student Mattress (6×3×4) - …",
    price: "₦35k",
    image: chair,
    condition: "New",
    conditionTone: "new",
    location: "Iyana Ipaja Camp",
    distance: "12km away",
    seller: "Chinedu M.",
    joined: "Joined 2023",
    liked: true,
  },
  {
    id: "4",
    title: "Sony WH-1000XM4 Wireless Noise…",
    price: "₦180k",
    image: headphones,
    condition: "Used - Good",
    location: "Yaba, Lagos",
    distance: "8.3km away",
    seller: "Amaka N.",
    joined: "Joined 2024",
  },
];

export default function Home() {
  const [activeCat, setActiveCat] = useState("All Items");

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h1 className="sr-only">Discover items on Kopa Market</h1>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            {/* Sidebar - desktop */}
            <div className="hidden lg:block">
              <FiltersSidebar />
            </div>

            {/* Main column */}
            <div className="space-y-5">
              {/* Search row */}
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <Search className="absolute w-4 h-4 -translate-y-1/2 left-4 top-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search for electronics, furniture, books…"
                    className="h-12 rounded-full border-border bg-card pl-11 pr-28 text-sm shadow-[var(--shadow-card)]"
                  />
                  <Button className="absolute right-1.5 top-1/2 h-9 -translate-y-1/2 rounded-full bg-foreground px-5 text-background hover:bg-foreground/90">
                    Search
                  </Button>
                </div>

                {/* Mobile filters trigger */}
                <Sheet>
                  <SheetTrigger asChild>
                    <Button
                      variant="outline"
                      size="icon"
                      className="w-12 h-12 rounded-full shrink-0 lg:hidden"
                      aria-label="Open filters"
                    >
                      <SlidersHorizontal className="w-5 h-5" />
                    </Button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="w-[320px] overflow-y-auto p-4"
                  >
                    <FiltersSidebar />
                  </SheetContent>
                </Sheet>
              </div>

              {/* Categories + sort */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((c) => (
                    <button
                      key={c}
                      onClick={() => setActiveCat(c)}
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        activeCat === c
                          ? "bg-foreground text-background"
                          : "border border-border bg-card text-foreground hover:border-primary/40"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-sm">
                  <span className="text-muted-foreground">Sort by:</span>
                  <button className="font-semibold text-foreground">
                    Recent ▾
                  </button>
                </div>
              </div>

              {/* Active filter chips */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  Active:
                </span>
                {activeFilters.map((f, i) => (
                  <span
                    key={f}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                      i === activeFilters.length - 1
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    {i === activeFilters.length - 1 && (
                      <span className="text-primary">✓</span>
                    )}
                    {f}
                    <button
                      aria-label={`Remove ${f}`}
                      className="opacity-60 hover:opacity-100"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))}
              </div>

              {/* Product grid */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-center gap-1.5 pt-4">
                <button
                  className="flex items-center justify-center border rounded-full h-9 w-9 border-border bg-card text-muted-foreground hover:border-primary/40"
                  aria-label="Previous page"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {[1, 2, 3].map((n) => (
                  <button
                    key={n}
                    className={`h-9 w-9 rounded-full text-sm font-semibold ${
                      n === 1
                        ? "bg-foreground text-background"
                        : "border border-border bg-card text-foreground hover:border-primary/40"
                    }`}
                  >
                    {n}
                  </button>
                ))}
                <span className="px-1 text-muted-foreground">…</span>
                <button className="text-sm font-semibold border rounded-full h-9 w-9 border-border bg-card text-foreground hover:border-primary/40">
                  12
                </button>
                <button
                  className="flex items-center justify-center border rounded-full h-9 w-9 border-border bg-card text-muted-foreground hover:border-primary/40"
                  aria-label="Next page"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
