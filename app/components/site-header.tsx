"use client";
import { Button } from "@/app/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import {
  Bell,
  CheckCheck,
  ChevronDown,
  Heart,
  LogOut,
  Menu,
  MessageCircle,
  Package,
  User,
  X
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { ROUTES } from "../lib/routes";
import ThemeToggle from "./ui/theme-toggle";

const navItems = [
  { label: "Discover", href: "/", active: true },
  { label: "Become a Seller", href: ROUTES.SELLER_ONBOARDING.INTRO },
  { label: "Seller Dashboard", href: ROUTES.SELLER_DASHBOARD.CREATE_LISTING },
  { label: "Admin", href: ROUTES.ADMIN.DASHBOARD },
  { label: "Login", href: ROUTES.AUTH.LOGIN },
  { label: "Signup", href: ROUTES.AUTH.SIGNUP },
  
];

const notifications = [
  {
    id: 1,
    icon: MessageCircle,
    title: "New message from David O.",
    desc: "Is the Apple Watch still available?",
    time: "2m ago",
    unread: true,
  },
  {
    id: 2,
    icon: Package,
    title: "Order shipped",
    desc: "Your Sony WH-1000XM4 is on the way.",
    time: "1h ago",
    unread: true,
  },
  {
    id: 3,
    icon: Heart,
    title: "Price drop alert",
    desc: "Vitafoam Mattress dropped to ₦35k.",
    time: "Yesterday",
    unread: false,
  },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-card/80 backdrop-blur-md">
      <div className="flex items-center justify-between h-16 px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center font-bold rounded-full h-9 w-9 bg-foreground text-background">
            K
          </div>
          <span className="text-lg font-semibold tracking-tight">
            Kopa Market
          </span>
        </div>

        {/* Desktop nav */}
        <nav className="items-center hidden gap-7 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative text-sm font-medium transition-colors hover:text-primary ${
                item.active ? "text-foreground" : "text-muted-foreground"
              }`}
            >
              {item.label}
              {item.active && (
                <span className="absolute -bottom-5.5 left-0 right-0 h-0.5 bg-primary" />
              )}
            </a>
          ))}
        </nav>

        {/* Right cluster */}
        <div className="flex items-center gap-1 sm:gap-2">
          <ThemeToggle />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative rounded-full"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute w-2 h-2 rounded-full right-2 top-2 bg-primary" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="p-0 w-80">
              <div className="flex items-center justify-between px-3 py-2.5">
                <div>
                  <div className="text-sm font-semibold">Notifications</div>
                  <div className="text-[11px] text-muted-foreground">
                    You have 2 unread messages
                  </div>
                </div>
                <button className="flex items-center gap-1 text-[11px] font-medium text-primary hover:underline">
                  <CheckCheck className="w-3 h-3" />
                  Mark all read
                </button>
              </div>
              <DropdownMenuSeparator className="m-0" />
              <div className="overflow-y-auto max-h-80">
                {notifications.map((n) => {
                  const Icon = n.icon;
                  return (
                    <DropdownMenuItem
                      key={n.id}
                      className="flex items-start gap-3 px-3 py-3 rounded-none"
                    >
                      <div
                        className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                          n.unread
                            ? "bg-primary/15 text-primary"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium truncate">
                            {n.title}
                          </span>
                          {n.unread && (
                            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                          )}
                        </div>
                        <p className="text-xs truncate text-muted-foreground">
                          {n.desc}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {n.time}
                        </p>
                      </div>
                    </DropdownMenuItem>
                  );
                })}
              </div>
              <DropdownMenuSeparator className="m-0" />
              <button className="block w-full px-3 py-2.5 text-center text-xs font-semibold text-primary hover:bg-accent">
                View all notifications
              </button>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            asChild
            variant="ghost"
            size="icon"
            className="hidden rounded-full sm:inline-flex"
            aria-label="Favorites"
          >
            <Link href={ROUTES.PRODUCT.SAVED}>
              <Heart className="w-5 h-5" />
            </Link>
          </Button>

          {/* Profile dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="items-center hidden gap-2 px-2 py-1 ml-1 transition-colors border rounded-full border-border bg-card hover:border-primary/40 sm:flex">
                <div className="w-8 h-8 rounded-full bg-linear-to-br from-primary to-primary-glow" />
                <div className="leading-tight text-left">
                  <div className="text-xs font-semibold">Emmanuel O.</div>
                  <div className="text-[10px] text-muted-foreground">
                    Lagos Camp
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-muted-foreground" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-60">
              <DropdownMenuLabel className="flex items-center gap-3 py-2">
                <div className="rounded-full h-9 w-9 bg-linear-to-br from-primary to-primary-glow" />
                <div>
                  <div className="text-sm font-semibold">Emmanuel O.</div>
                  <div className="text-[11px] font-normal text-muted-foreground">
                    emmanuel@kopa.ng
                  </div>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <Link href={ROUTES.USER.PROFILE} className="flex gap-2">
                  <User className="w-4 h-4" />
                  My Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Link href={ROUTES.PRODUCT.SAVED} className="flex gap-2">
                  <Heart className="w-4 h-4" />
                  Saved Items
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem></DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="text-destructive focus:text-destructive">
                <LogOut className="w-4 h-4" />
                Log out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="border-t border-border bg-card lg:hidden">
          <nav className="flex flex-col px-4 py-3 mx-auto max-w-7xl sm:px-6">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium ${
                  item.active
                    ? "bg-accent text-accent-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
