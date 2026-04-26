import { Button } from "@/app/components/ui/button";
import { SavedItem } from "@/app/lib/utils";
import { AlertCircle, BadgeCheck, MapPin, Search, Trash2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function SavedCard({ item }: { item: SavedItem }) {
  const isSold = item.status === "sold_out";
  const isPending = item.status === "pending";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)] transition-all hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-elevated)]">
      <div
        className={`relative aspect-[4/3] overflow-hidden ${isSold ? "bg-muted" : ""}`}
      >
        <Image
          src={item.image}
          alt={item.title}
          loading="eager"
          width={512}
          height={384}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            isSold ? "opacity-60 grayscale" : ""
          }`}
        />

        {/* Top-left status pill */}
        <div className="absolute left-2 top-2">
          {isPending ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-(--warning) px-2 py-1 text-[10px] font-semibold text-(--warning-foreground) shadow-sm">
              <AlertCircle className="w-3 h-3" /> Verification Pending
            </span>
          ) : item.verified ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2 py-1 text-[10px] font-semibold text-primary-foreground shadow-sm">
              <BadgeCheck className="w-3 h-3" /> Verified Seller
            </span>
          ) : null}
        </div>

        {/* Top-right delete */}
        <button
          aria-label="Remove from saved"
          className="absolute flex items-center justify-center rounded-full shadow-sm right-2 top-2 h-7 w-7 bg-card/90 text-muted-foreground backdrop-blur hover:bg-destructive hover:text-destructive-foreground"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>

        {/* Sold out overlay tag */}
        {isSold && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="rounded-md bg-card/95 px-3 py-1.5 text-xs font-semibold tracking-wide text-foreground shadow">
              Sold Out
            </span>
          </div>
        )}

        {/* Bottom camp tag */}
        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-foreground/85 px-2 py-1 text-[10px] font-medium text-background backdrop-blur">
          <MapPin className="w-3 h-3" /> {item.camp}
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <h3 className="text-sm font-semibold leading-snug line-clamp-2">
          {item.title}
        </h3>
        <p className="mt-1 text-[11px] text-muted-foreground">
          {item.category}
        </p>

        <div className="flex items-baseline gap-2 mt-3">
          {isSold ? (
            <span className="text-base font-bold line-through text-muted-foreground">
              {item.price}
            </span>
          ) : (
            <span className="text-base font-bold text-foreground">
              {item.price}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mt-4">
          {isSold ? (
            <Button
              variant="outline"
              className="w-full text-xs rounded-lg border-border hover:border-primary/40"
            >
              <Search className="mr-1 h-3.5 w-3.5" /> Find Similar Items
            </Button>
          ) : (
            <>
              <Link
                href="/product/$id"
                className="flex-1 px-3 py-2 text-xs font-semibold text-center border rounded-lg border-border bg-background hover:border-primary/40"
              >
                View Details
              </Link>
              <button className="flex items-center justify-center flex-1 gap-1 px-3 py-2 text-xs font-semibold rounded-lg bg-primary text-primary-foreground hover:bg-primary/90">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-current">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347" />
                </svg>
                Chat
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
