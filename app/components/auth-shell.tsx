"use client";
import { ShieldCheck, Star } from "lucide-react";
import corper from "@/app/assets/auth-corper.jpg";
import Link from "next/link";
import Image from "next/image";

export function AuthShell({
  variant,
  children,
  footer,
}: {
  variant: "signup" | "login";
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40">
      {/* Top bar */}
      <header className="w-full">
        <div className="flex items-center justify-between max-w-6xl px-4 py-4 mx-auto sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center font-bold rounded-full h-9 w-9 bg-foreground text-background">
              K
            </div>
            <span className="text-base font-semibold tracking-tight">
              Kopa Market
            </span>
          </Link>
          <a
            href="#"
            className="text-xs font-medium text-muted-foreground hover:text-primary sm:text-sm"
          >
            Need help?
          </a>
        </div>
      </header>

      <main className="flex items-start justify-center flex-1 px-4 pb-10 sm:px-6 lg:px-8">
        <div className="w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,420px)]">
            {/* Form side */}
            <div className="order-2 p-6 sm:p-8 lg:order-1 lg:p-10">
              {children}
            </div>

            {/* Image side */}
            <div className="relative order-1 hidden overflow-hidden min-h-105 lg:order-2 lg:block">
              <Image
                src={corper}
                alt="NYSC corps member"
                className="absolute inset-0 object-cover w-full h-full"
                loading="eager"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

              {variant === "signup" ? (
                <div className="absolute p-4 text-white inset-x-5 bottom-5 rounded-2xl bg-black/55 backdrop-blur-md">
                  <div className="flex items-center gap-1 mb-1 text-amber-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm leading-snug">
                    “Selling my old study materials and camp gear was incredibly
                    fast. Knowing every buyer is a verified corps member gave me
                    the confidence to arrange meetups without worry.”
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <div className="rounded-full h-7 w-7 bg-linear-to-br from-primary to-primary-glow" />
                    <div className="text-xs">
                      <div className="font-semibold">Chioma N.</div>
                      <div className="opacity-70">
                        Batch B, Stream II — Lagos State
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="absolute p-4 text-white border inset-x-5 bottom-5 rounded-2xl border-amber-400/40 bg-black/65 backdrop-blur-md">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center justify-center rounded-full h-7 w-7 bg-amber-500/20 text-amber-400">
                      <ShieldCheck className="w-4 h-4" />
                    </div>
                    <div className="text-sm font-semibold">
                      Seller Verification Required
                    </div>
                    <span className="ml-auto rounded-md bg-amber-500/20 px-1.5 py-0.5 text-[10px] font-bold uppercase text-amber-300">
                      Mandatory
                    </span>
                  </div>
                  <p className="text-xs leading-snug opacity-90">
                    To maintain trust in our marketplace, all sellers must
                    complete NYSC ID and facial liveness verification before
                    listing items.
                  </p>
                  <ul className="mt-3 space-y-1 text-xs">
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span> Valid NYSC ID Card
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span> Real-time Face
                      Scan
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="text-primary">✓</span> Active WhatsApp
                      Number
                    </li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <footer className="px-4 pb-6 text-xs text-center text-muted-foreground">
        {footer}
      </footer>
    </div>
  );
}
