"use client"
import chair from "@/app/assets/product-chair.jpg";
import headphones from "@/app/assets/product-headphones.jpg";
import laptop from "@/app/assets/product-laptop.jpg";
import watch from "@/app/assets/product-watch.jpg";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { Button } from "@/app/components/ui/button";
import { WhatsAppConnectModal } from "@/app/components/ui/whatsapp-connect-modal";
import {
  BadgeCheck,
  ChevronRight,
  Clock,
  Eye,
  Flag,
  Heart,
  MapPin,
  Phone,
  Share2,
  ShieldCheck,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import SafetyCard from "./safety-card";


const gallery = [laptop, chair, headphones, watch];

export default function ProductIdClient() {
  const [active, setActive] = useState(0);
  const [liked, setLiked] = useState(false);
  const [waOpen, setWaOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground sm:text-sm"
          >
            <Link href="/" className="hover:text-primary">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="hover:text-primary">Electronics</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="hover:text-primary">Laptops</span>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-foreground">MacBook Pro M1 2020</span>
          </nav>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            {/* Gallery */}
            <section>
              <div className="relative overflow-hidden border rounded-2xl border-border bg-muted">
                <Image
                  src={gallery[active]}
                  alt="MacBook Pro M1 2020"
                  width={1024}
                  height={1024}
                  className="object-cover w-full aspect-square"
                />
                <div className="absolute flex flex-col gap-2 right-3 top-3">
                  <button
                    onClick={() => setLiked(!liked)}
                    aria-label="Save item"
                    className="flex items-center justify-center rounded-full shadow-sm h-9 w-9 bg-card/90 backdrop-blur hover:bg-card"
                  >
                    <Heart
                      className={`h-4 w-4 ${liked ? "fill-destructive text-destructive" : "text-muted-foreground"}`}
                    />
                  </button>
                  <button
                    aria-label="Share"
                    className="flex items-center justify-center rounded-full shadow-sm h-9 w-9 bg-card/90 backdrop-blur hover:bg-card"
                  >
                    <Share2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Thumbnails */}
              <div className="grid grid-cols-4 gap-2 mt-3 sm:gap-3">
                {gallery.map((src, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`overflow-hidden rounded-xl border-2 transition-colors ${
                      active === i ? "border-primary" : "border-border hover:border-primary/40"
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`View ${i + 1}`}
                      loading="lazy"
                      width={256}
                      height={256}
                      className="object-cover w-full aspect-square"
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* Info */}
            <section className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-muted px-2 py-1 text-[11px] font-medium text-foreground">
                  Electronics
                </span>
                <span className="rounded-md bg-foreground/85 px-2 py-1 text-[11px] font-semibold text-background">
                  Used - Like New
                </span>
                <span className="ml-auto inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Clock className="w-3 h-3" /> Posted 2 hrs ago
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-bold leading-tight tracking-tight sm:text-3xl">
                MacBook Pro M1 2020 (8GB/256GB) — Silver
              </h1>

              <div className="flex items-baseline gap-3 mt-3">
                <span className="text-3xl font-extrabold text-primary sm:text-4xl">₦140,000</span>
                <span className="text-base line-through text-muted-foreground">₦160,000</span>
              </div>

              <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 text-primary" /> Ikeja, Lagos
                <span className="text-xs opacity-70">(2.5km away)</span>
              </p>

              {/* Description */}
              <div className="mt-6">
                <h2 className="text-base font-semibold">Description</h2>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  <p>
                    Selling my MacBook Pro M1. It&apos;s in pristine condition, carefully used for basic
                    NYSC assignments and light browsing. No scratches or dents. Battery health is at
                    92%, lasts all day easily.
                  </p>
                  <p>
                    Comes with the original charger and box. Reason for selling: Upgrading to a
                    desktop setup.
                  </p>
                  <ul className="ml-5 space-y-1 list-disc text-foreground">
                    <li>Apple M1 Chip (8-core CPU, 8-core GPU)</li>
                    <li>8GB Unified Memory</li>
                    <li>256GB SSD Storage</li>
                    <li>13.3-inch Retina display</li>
                    <li>Touch Bar and Touch ID</li>
                  </ul>
                </div>
              </div>

              {/* CTA buttons */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
                <Button
                  onClick={() => setWaOpen(true)}
                  className="h-12 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <svg viewBox="0 0 24 24" className="mr-1.5 h-4 w-4 fill-current">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                  </svg>
                  Chat on WhatsApp
                </Button>
                <Button
                  variant="outline"
                  className="h-12 px-6 rounded-xl border-border hover:border-primary/40"
                >
                  <Phone className="mr-1.5 h-4 w-4" /> Call Seller
                </Button>
              </div>
              <p className="mt-2 text-center text-[11px] text-muted-foreground">
                <ShieldCheck className="inline w-3 h-3 mr-1 text-primary" />
                Never pay in advance. Inspect the item before payment.
              </p>

              {/* Seller */}
              <div className="mt-6 rounded-2xl border border-border bg-card p-4 shadow-(--shadow-card)">
                <div className="text-xs font-semibold text-muted-foreground">About the Seller</div>
                <div className="flex items-center justify-between gap-3 mt-2">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full h-11 w-11 bg-linear-to-br from-primary to-primary-glow" />
                    <div>
                      <div className="flex items-center gap-1.5 text-sm font-semibold">
                        David O.
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[10px] font-medium text-primary">
                          <BadgeCheck className="w-3 h-3" /> ID Verified
                        </span>
                      </div>
                      <div className="text-[11px] text-muted-foreground">
                        NYSC Batch B Stream 1
                      </div>
                    </div>
                  </div>
                  <button className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                    <Eye className="h-3.5 w-3.5" /> View Profile
                  </button>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-border pt-3 text-[11px] text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3 h-3" /> Joined Oct 2023
                  </span>
                  <span className="inline-flex items-center gap-1">
                    ⚡ Replies in ~15 mins
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-muted-foreground">
                <span>Ad ID: KPA-847291</span>
                <button className="inline-flex items-center gap-1 font-medium text-destructive hover:underline">
                  <Flag className="w-3 h-3" /> Report this listing
                </button>
              </div>
            </section>
          </div>

          {/* Safety tips */}
          <section className="mt-10 rounded-2xl border border-border bg-card p-5 shadow-(--shadow-card) sm:p-6">
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="w-4 h-4 text-primary" /> Safety Tips for Buyers
            </h2>
            <div className="grid grid-cols-1 gap-3 mt-4 sm:grid-cols-3">
              <SafetyCard
                icon={<MapPin className="w-4 h-4" />}
                title="Meet in Public"
                desc="Always arrange to meet sellers in safe, public locations like the NYSC camp, a busy mall, or a well-lit eatery."
              />
              <SafetyCard
                icon={<Eye className="w-4 h-4" />}
                title="Inspect Before Payment"
                desc="Never pay in advance. Thoroughly check the item to ensure it matches the description before handing over any money."
              />
              <SafetyCard
                icon={<BadgeCheck className="w-4 h-4" />}
                title="Trust the Badge"
                desc='Prioritize sellers with the green "ID Verified" badge. This means Kopa Market has verified their government ID and face scan.'
              />
            </div>
          </section>
        </div>
      </main>

      <SiteFooter />

      <WhatsAppConnectModal
        open={waOpen}
        onOpenChange={setWaOpen}
        sellerName="David O."
        sellerPhone="+234 812 345 6789"
        itemTitle="MacBook Pro M1 2020 (8GB/256GB) — Silver"
        itemPrice="₦140,000"
      />
    </div>
  );
  
}
