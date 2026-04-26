import { Trash2, BadgeCheck, AlertCircle, MapPin, Search } from "lucide-react";
import { SiteHeader } from "@/app/components/site-header";
import { Button } from "@/app/components/ui/button";
import laptop from "@/app/assets/product-laptop.jpg";
import chair from "@/app/assets/product-chair.jpg";
import desk from "@/app/assets/product-desk.jpg";
import sneakers from "@/app/assets/product-sneakers.jpg";
import Image, { StaticImageData } from "next/image";
import Link from "next/link";

export function ExtendedFooter() {
  const cols = [
    {
      title: "Platform",
      links: ["Discover Items", "Become a Seller", "Safety Guidelines"],
    },
    { title: "Support", links: ["Help Center", "Contact Us", "Report an Issue"] },
    { title: "Legal", links: ["Terms of Service", "Privacy Policy"] },
  ];
  return (
    <footer className="mt-12 border-t border-border bg-card">
      <div className="grid grid-cols-1 gap-8 px-4 py-10 mx-auto max-w-7xl sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 text-xs font-bold rounded-full bg-foreground text-background">
              K
            </div>
            <span className="font-semibold">Kopa Market</span>
          </div>
          <p className="max-w-xs mt-3 text-xs leading-relaxed text-muted-foreground">
            The trusted marketplace for NYSC corps members to buy and sell securely.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <div className="text-sm font-semibold">{c.title}</div>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {c.links.map((l) => (
                <li key={l}>
                  <a href="#" className="hover:text-primary">
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-border">
        <div className="flex flex-col items-center justify-between gap-3 px-4 py-4 mx-auto text-xs max-w-7xl text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>© 2024 Kopa Market. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <a href="#" aria-label="Twitter" className="hover:text-primary">
              𝕏
            </a>
            <a href="#" aria-label="Instagram" className="hover:text-primary">
              IG
            </a>
            <a href="#" aria-label="Facebook" className="hover:text-primary">
              f
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}