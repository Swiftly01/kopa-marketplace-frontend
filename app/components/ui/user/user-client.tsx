"use client"
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Separator } from "@/app/components/ui/separator";
import { Switch } from "@/app/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Textarea } from "@/app/components/ui/textarea";
import {
  Bell,
  Camera,
  CheckCircle2,
  Edit3,
  Heart,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  Save,
  Shield,
  ShoppingBag,
  Star,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { toast } from "sonner";

const recentOrders = [
  {
    id: "ORD-2241",
    title: "Apple Watch Series 7",
    price: "₦120,000",
    status: "Delivered",
    date: "Apr 18, 2026",
  },
  {
    id: "ORD-2238",
    title: "Sony WH-1000XM4 Headphones",
    price: "₦180,000",
    status: "In Transit",
    date: "Apr 22, 2026",
  },
  {
    id: "ORD-2231",
    title: "Vitafoam Student Mattress",
    price: "₦35,000",
    status: "Delivered",
    date: "Apr 10, 2026",
  },
];

 export default function UserClient() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Emmanuel O.",
    email: "emmanuel@kopa.ng",
    phone: "+234 812 345 6789",
    location: "Lagos Camp, Iyana Ipaja",
    bio: "NYSC Corps Member · Batch B Stream II. Buying & selling within camp.",
  });
  const [notif, setNotif] = useState({ messages: true, orders: true, promos: false });

  const handleSave = () => {
    setEditing(false);
    toast.success("Profile updated successfully");
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full max-w-6xl px-4 py-6 mx-auto sm:px-6 lg:px-8">
          {/* Hero card */}
          <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
            <div className="w-full h-28 bg-gradient-to-r from-primary/30 via-primary/10 to-primary-glow/30 sm:h-36" />
            <div className="px-5 pb-6 sm:px-8">
              <div className="flex flex-col gap-4 -mt-12 sm:-mt-14 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-end gap-4">
                  <div className="relative">
                    <div className="w-24 h-24 border-4 rounded-full border-card bg-gradient-to-br from-primary to-primary-glow sm:h-28 sm:w-28" />
                    <button
                      aria-label="Change avatar"
                      className="absolute flex items-center justify-center w-8 h-8 border rounded-full shadow-md bottom-1 right-1 border-border bg-background text-foreground hover:bg-muted"
                    >
                      <Camera className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="pb-1">
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-bold sm:text-2xl">{profile.name}</h1>
                      <Badge className="gap-1 rounded-full bg-primary/15 text-primary hover:bg-primary/15">
                        <CheckCircle2 className="w-3 h-3" /> Verified
                      </Badge>
                    </div>
                    <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
                      <MapPin className="h-3.5 w-3.5" /> {profile.location}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  {editing ? (
                    <Button onClick={handleSave} className="gap-2">
                      <Save className="w-4 h-4" /> Save changes
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      onClick={() => setEditing(true)}
                      className="gap-2"
                    >
                      <Edit3 className="w-4 h-4" /> Edit profile
                    </Button>
                  )}
                </div>
              </div>

              {/* Stat strip */}
              <div className="grid grid-cols-2 gap-3 mt-6 sm:grid-cols-4">
                {[
                  { icon: ShoppingBag, label: "Orders", value: "14" },
                  { icon: Heart, label: "Saved", value: "32" },
                  { icon: Star, label: "Rating", value: "4.9" },
                  { icon: Shield, label: "Trust score", value: "92%" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="flex items-center gap-3 p-3 border rounded-2xl border-border bg-background/40"
                  >
                    <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                      <s.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-base font-bold leading-none">{s.value}</div>
                      <div className="mt-1 text-[11px] text-muted-foreground">{s.label}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Tabs */}
          <Tabs defaultValue="info" className="mt-6">
            <TabsList className="justify-start w-full p-1 overflow-x-auto rounded-2xl bg-card sm:w-auto">
              <TabsTrigger value="info" className="rounded-xl">
                Personal Info
              </TabsTrigger>
              <TabsTrigger value="orders" className="rounded-xl">
                My Orders
              </TabsTrigger>
              <TabsTrigger value="notifications" className="rounded-xl">
                Notifications
              </TabsTrigger>
              <TabsTrigger value="security" className="rounded-xl">
                Security
              </TabsTrigger>
            </TabsList>

            {/* Personal Info */}
            <TabsContent value="info" className="mt-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] lg:col-span-2">
                  <h2 className="text-base font-semibold">Account details</h2>
                  <p className="text-xs text-muted-foreground">
                    Keep your details up-to-date so buyers and sellers can reach you.
                  </p>
                  <Separator className="my-4" />
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <Label htmlFor="name">Full name</Label>
                      <Input
                        id="name"
                        value={profile.name}
                        onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                        disabled={!editing}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                        disabled={!editing}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone (WhatsApp)</Label>
                      <Input
                        id="phone"
                        value={profile.phone}
                        onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                        disabled={!editing}
                        className="mt-1.5"
                      />
                    </div>
                    <div>
                      <Label htmlFor="location">Camp / Location</Label>
                      <Input
                        id="location"
                        value={profile.location}
                        onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                        disabled={!editing}
                        className="mt-1.5"
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <Label htmlFor="bio">Bio</Label>
                      <Textarea
                        id="bio"
                        rows={3}
                        value={profile.bio}
                        onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
                        disabled={!editing}
                        className="mt-1.5 resize-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Verification panel */}
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <h2 className="text-base font-semibold">Verification</h2>
                  <p className="text-xs text-muted-foreground">
                    Verified accounts get more buyer trust.
                  </p>
                  <ul className="mt-4 space-y-3 text-sm">
                    {[
                      { label: "Email verified", done: true, icon: Mail },
                      { label: "Phone confirmed", done: true, icon: Phone },
                      { label: "ID verified (NIN)", done: true, icon: Shield },
                      { label: "Face liveness check", done: false, icon: Camera },
                    ].map((v) => (
                      <li
                        key={v.label}
                        className="flex items-center justify-between p-3 border rounded-xl border-border bg-background/50"
                      >
                        <div className="flex items-center gap-2.5">
                          <v.icon className="w-4 h-4 text-muted-foreground" />
                          <span>{v.label}</span>
                        </div>
                        {v.done ? (
                          <Badge className="rounded-full bg-primary/15 text-primary hover:bg-primary/15">
                            Done
                          </Badge>
                        ) : (
                          <Button asChild size="sm" variant="outline" className="rounded-full h-7">
                            <Link href="/seller-onboarding/face-scan">Complete</Link>
                          </Button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            {/* Orders */}
            <TabsContent value="orders" className="mt-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base font-semibold">Recent orders</h2>
                    <p className="text-xs text-muted-foreground">
                      Track purchases and view delivery updates.
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" className="text-primary">
                    View all
                  </Button>
                </div>
                <div className="mt-4 divide-y divide-border">
                  {recentOrders.map((o) => (
                    <div
                      key={o.id}
                      className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-primary/10 text-primary">
                          <Package className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{o.title}</p>
                          <p className="text-[11px] text-muted-foreground">
                            {o.id} · {o.date}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 sm:gap-4">
                        <span className="text-sm font-semibold">{o.price}</span>
                        <Badge
                          variant="secondary"
                          className={`rounded-full ${
                            o.status === "Delivered"
                              ? "bg-primary/15 text-primary"
                              : "bg-warning/15 text-warning"
                          }`}
                        >
                          {o.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Notifications */}
            <TabsContent value="notifications" className="mt-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                <h2 className="text-base font-semibold">Notification preferences</h2>
                <p className="text-xs text-muted-foreground">
                  Choose what you want to be notified about.
                </p>
                <div className="mt-4 space-y-3">
                  {[
                    {
                      key: "messages" as const,
                      icon: MessageCircle,
                      title: "Messages",
                      desc: "New chats from buyers and sellers",
                    },
                    {
                      key: "orders" as const,
                      icon: Package,
                      title: "Order updates",
                      desc: "Status changes on your purchases & sales",
                    },
                    {
                      key: "promos" as const,
                      icon: Bell,
                      title: "Promotions",
                      desc: "Camp deals and price drops",
                    },
                  ].map((n) => (
                    <div
                      key={n.key}
                      className="flex items-center justify-between p-4 border rounded-xl border-border bg-background/50"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                          <n.icon className="w-4 h-4" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{n.title}</p>
                          <p className="text-[11px] text-muted-foreground">{n.desc}</p>
                        </div>
                      </div>
                      <Switch
                        checked={notif[n.key]}
                        onCheckedChange={(v) => setNotif({ ...notif, [n.key]: v })}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            {/* Security */}
            <TabsContent value="security" className="mt-4">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold">Password</h2>
                      <p className="text-xs text-muted-foreground">
                        Last changed 2 months ago
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" className="w-full mt-4">
                    Change password
                  </Button>
                </div>

                <div className="p-5 border rounded-2xl border-destructive/30 bg-destructive/5">
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-destructive/15 text-destructive">
                      <Trash2 className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base font-semibold">Delete account</h2>
                      <p className="text-xs text-muted-foreground">
                        Permanently remove your data. This cannot be undone.
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="destructive"
                    className="w-full mt-4"
                    onClick={() => toast.error("Contact support to delete your account.")}
                  >
                    Request deletion
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
