"use client";
import {
  LayoutDashboard,
  ShieldCheck,
  PackageSearch,
  Users,
  FileText,
} from "lucide-react";
import { SiteHeader } from "@/app/components/site-header";
import { SiteFooter } from "@/app/components/site-footer";
import { Badge } from "@/app/components/ui/badge";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ROUTES } from "../lib/routes";

const overView = ROUTES.ADMIN.DASHBOARD;
const verification = ROUTES.ADMIN.VERIFICATION;
const moderation = ROUTES.ADMIN.MODERATION;
const users = ROUTES.ADMIN.USERS;
const logs = ROUTES.ADMIN.USERS;
const profile = ROUTES.ADMIN.PROFILE;

const navItems = [
  { label: "Overview", to: overView, icon: LayoutDashboard },
  {
    label: "Seller Verification Queue",
    to: verification,
    icon: ShieldCheck,
    badge: 12,
  },
  {
    label: "Product Moderation",
    to: moderation,
    icon: PackageSearch,
    badge: 8,
  },
  { label: "User Management", to: users, icon: Users },
   { label: "Profile", to: users, icon: Users },
  { label: "Audit Logs", to: logs, icon: FileText },
] as const;

export default function AdminShell({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-6 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[240px_1fr]">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-20 lg:h-fit">
              <div className="rounded-2xl border border-border bg-card p-3 shadow-(--shadow-card)">
                <div className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Admin Hub
                </div>
                <nav className="space-y-1">
                  {navItems.map((item, i) => {
                    const Icon = item.icon;
                    const isActive =
                      item.to === "/admin"
                        ? pathname === "/admin"
                        : pathname.startsWith(item.to);
                    return (
                      <Link
                        key={i}
                        href={item.to}
                        className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-sm transition ${
                          isActive
                            ? "bg-foreground text-background font-semibold"
                            : "text-muted-foreground hover:bg-muted hover:text-foreground"
                        }`}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon className="w-4 h-4" />
                          <span className="truncate">{item.label}</span>
                        </span>
                        {"badge" in item && item.badge ? (
                          <Badge
                            variant="secondary"
                            className={`h-5 min-w-5 justify-center rounded-full px-1.5 text-[10px] ${
                              isActive
                                ? "bg-background text-foreground"
                                : "bg-destructive/15 text-destructive"
                            }`}
                          >
                            {item.badge}
                          </Badge>
                        ) : null}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            </aside>

            {/* Content */}
            <section>
              <header className="mb-5">
                <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {description}
                </p>
              </header>
              {children}
            </section>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
