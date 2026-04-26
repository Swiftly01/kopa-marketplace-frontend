"use client";
import React from 'react'
import { useState, useRef } from "react";
import {
  ArrowLeft,
  ImagePlus,
  Plus,
  MapPin,
  AlertTriangle,
  Smartphone,
} from "lucide-react";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import Link from "next/link";
import Image from "next/image";
import { ROUTES } from '@/app/lib/routes';

export default function CreateListingClient() {
  const [title, setTitle] = useState("");
  const [photos, setPhotos] = useState<(string | null)[]>(Array(5).fill(null));
  const inputRef = useRef<HTMLInputElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const handleFiles = (files: FileList | null, idx: number) => {
    if (!files?.[0]) return;
    const url = URL.createObjectURL(files[0]);
    setPhotos((p) => p.map((v, i) => (i === idx ? url : v)));
  };

  const cover = photos[0];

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
                Create Listing
              </h1>
              <p className="text-sm text-muted-foreground">
                Fill in the details below to list your item on Kopa Marketplace.
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" className="h-10 rounded-xl">
                Save Draft
              </Button>
              <Button className="h-10 rounded-xl bg-foreground text-background hover:bg-foreground/90">
                Publish Listing
              </Button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
            <div className="space-y-6">
              {/* Photos */}
              <section className="rounded-2xl border border-border bg-card p-5 shadow-(--shadow-card)">
                <h2 className="text-base font-semibold">Item Photos</h2>
                <p className="text-xs text-muted-foreground">
                  Upload up to 5 photos. First photo will be the cover.
                </p>

                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => handleFiles(e.target.files, activeIdx)}
                />

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-[1.4fr_1fr]">
                  {/* Cover */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveIdx(0);
                      inputRef.current?.click();
                    }}
                    className="relative flex items-center justify-center w-full overflow-hidden border-2 border-dashed group aspect-square rounded-xl border-border bg-muted/40 hover:border-primary/40"
                  >
                    {cover ? (
                      <Image
                        src={cover}
                        width={100}
                        height={100}
                        alt="Cover"
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="text-center">
                        <div className="flex items-center justify-center w-10 h-10 mx-auto rounded-full bg-background text-muted-foreground">
                          <ImagePlus className="w-5 h-5" />
                        </div>
                        <div className="mt-2 text-xs font-semibold">
                          Add Cover Photo
                        </div>
                        <div className="text-[10px] text-muted-foreground">
                          JPEG, PNG up to 8MB
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    {[1, 2, 3, 4].map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => {
                          setActiveIdx(i);
                          inputRef.current?.click();
                        }}
                        className="relative flex items-center justify-center overflow-hidden border-2 border-dashed aspect-square rounded-xl border-border bg-muted/40 hover:border-primary/40"
                      >
                        {photos[i] ? (
                          <Image
                            width={100}
                            height={100}
                            src={photos[i] as string}
                            alt={`Photo ${i}`}
                            className="object-cover w-full h-full"
                          />
                        ) : (
                          <Plus className="w-5 h-5 text-muted-foreground" />
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Basic info */}
              <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h2 className="text-base font-semibold">Basic Information</h2>
                <div className="grid gap-4 mt-4">
                  <div>
                    <label className="text-xs font-semibold">
                      Listing Title
                    </label>
                    <Input
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Fairly Used HP Laptop, 8GB RAM"
                      className="mt-1.5 h-11 rounded-xl"
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-semibold">Category</label>
                      <select className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm">
                        <option>Electronics</option>
                        <option>Fashion</option>
                        <option>Home & Living</option>
                        <option>Books</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold">Condition</label>
                      <select className="mt-1.5 h-11 w-full rounded-xl border border-border bg-background px-3 text-sm">
                        <option>Brand New</option>
                        <option>Used - Like New</option>
                        <option>Used - Good</option>
                        <option>For Parts</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs font-semibold">Price (₦)</label>
                      <Input
                        placeholder="0.00"
                        className="mt-1.5 h-11 rounded-xl"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold">
                        Pickup Location
                      </label>
                      <Input
                        placeholder="e.g. Ikeja, Lagos"
                        className="mt-1.5 h-11 rounded-xl"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-semibold">Description</label>
                    <textarea
                      rows={4}
                      placeholder="Describe your item — include specs, age, reason for selling…"
                      className="mt-1.5 w-full rounded-xl border border-border bg-background p-3 text-sm"
                    />
                  </div>
                </div>
              </section>
            </div>

            {/* Live Preview */}
            <aside className="space-y-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-(--shadow-card)">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold">Live Preview</h3>
                  <span className="inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                    <Smartphone className="w-3 h-3" /> Mobile View
                  </span>
                </div>

                <div className="mt-3 overflow-hidden border rounded-xl border-border bg-background">
                  <div className="flex items-center justify-center aspect-square bg-muted/40">
                    {cover ? (
                      <Image
                        width={100}
                        height={100}
                        src={cover}
                        alt="Preview"
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <ImagePlus className="w-8 h-8 text-muted-foreground/50" />
                    )}
                  </div>
                  <div className="p-3">
                    <div className="text-sm font-semibold">
                      {title || "Listing Title…"}
                    </div>
                    <div className="mt-0.5 text-base font-bold text-primary">
                      ₦0
                    </div>
                    <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-muted-foreground">
                      <MapPin className="w-3 h-3" /> Location
                    </div>
                    <div className="flex items-center gap-2 pt-3 mt-3 border-t border-border">
                      <div className="w-6 h-6 rounded-full bg-linear-to-br from-primary to-primary-glow" />
                      <span className="text-[11px] font-medium">
                        Emmanuel O.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2 p-3 mt-3 border rounded-xl border-warning/30 bg-warning/10">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[oklch(0.65_0.17_75)]" />
                  <p className="text-[11px] leading-relaxed text-muted-foreground">
                    Your listing will be visible to all verified corps members
                    once published.
                  </p>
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
