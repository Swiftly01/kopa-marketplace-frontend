"use client";
import { useState } from "react";
import {
  Camera,
  ShieldCheck,
  Mail,
  Phone,
  KeyRound,
  Smartphone,
  History,
  LogOut,
  Save,
  Edit3,
  Activity,
  Users,
  PackageSearch,
  AlertTriangle,
  Crown,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Textarea } from "@/app/components/ui/textarea";
import { Badge } from "@/app/components/ui/badge";
import { Switch } from "@/app/components/ui/switch";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/app/components/ui/tabs";
import { Separator } from "@/app/components/ui/separator";
import AdminShell from "../../admin-shell";



const sessions = [
  {
    id: "s1",
    device: "MacBook Pro · Chrome",
    location: "Lagos, NG",
    ip: "102.89.41.12",
    last: "Active now",
    current: true,
  },
  {
    id: "s2",
    device: "iPhone 15 · Safari",
    location: "Lagos, NG",
    ip: "102.89.41.18",
    last: "2h ago",
    current: false,
  },
  {
    id: "s3",
    device: "Windows · Edge",
    location: "Abuja, NG",
    ip: "197.210.55.40",
    last: "Yesterday",
    current: false,
  },
];

const recentActions = [
  {
    icon: ShieldCheck,
    label: "Approved seller verification",
    target: "Amaka Eze",
    time: "10m ago",
  },
  {
    icon: PackageSearch,
    label: "Removed listing",
    target: "AirPods Pro (lst_4407)",
    time: "1h ago",
  },
  {
    icon: Users,
    label: "Suspended account",
    target: "Samuel A.",
    time: "3h ago",
  },
  {
    icon: AlertTriangle,
    label: "Reviewed flagged report",
    target: "Report #R-228",
    time: "Yesterday",
  },
];

export default function ProfileClient() {
  const [editing, setEditing] = useState(false);
  const [profile, setProfile] = useState({
    name: "Tunde Bello",
    email: "tunde@kopa.market",
    phone: "+234 802 111 2233",
    title: "Head of Trust & Safety",
    bio: "Oversees seller verification, moderation, and policy enforcement across Kopa Market.",
  });
  const [twoFA, setTwoFA] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);

  const handleSave = () => {
    setEditing(false);
    toast.success("Admin profile updated");
  };

  return (
    <AdminShell
      title="Admin Profile"
      description="Manage your administrator account, permissions, and security."
    >
      {/* Header card */}
      <section className="overflow-hidden rounded-3xl border border-border bg-card shadow-[var(--shadow-card)]">
        <div className="w-full h-24 bg-gradient-to-r from-primary/30 via-primary-glow/20 to-primary/30 sm:h-28" />
        <div className="px-5 pb-5 sm:px-7">
          <div className="flex flex-col gap-4 -mt-12 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <div className="relative">
                <div className="flex items-center justify-center w-24 h-24 text-2xl font-bold border-4 rounded-full border-card bg-gradient-to-br from-primary to-primary-glow text-primary-foreground">
                  TB
                </div>
                <button
                  aria-label="Change avatar"
                  className="absolute flex items-center justify-center w-8 h-8 border rounded-full shadow-md bottom-1 right-1 border-border bg-background text-foreground hover:bg-muted"
                >
                  <Camera className="w-4 h-4" />
                </button>
              </div>
              <div className="pb-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-xl font-bold sm:text-2xl">
                    {profile.name}
                  </h2>
                  <Badge className="gap-1 rounded-full bg-primary/15 text-primary hover:bg-primary/15">
                    <Crown className="w-3 h-3" /> Super Admin
                  </Badge>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {profile.title}
                </p>
              </div>
            </div>
            <div className="flex gap-2">
              {editing ? (
                <Button onClick={handleSave} className="gap-2">
                  <Save className="w-4 h-4" /> Save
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

          {/* Mini KPIs */}
          <div className="grid grid-cols-2 gap-3 mt-6 sm:grid-cols-4">
            {[
              { icon: ShieldCheck, label: "Verifications", value: "248" },
              { icon: PackageSearch, label: "Moderations", value: "1,402" },
              { icon: Users, label: "Users handled", value: "94" },
              { icon: Activity, label: "Actions today", value: "17" },
            ].map((s) => (
              <div
                key={s.label}
                className="flex items-center gap-3 p-3 border rounded-2xl border-border bg-background/40"
              >
                <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                  <s.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-base font-bold leading-none">
                    {s.value}
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">
                    {s.label}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Tabs defaultValue="info" className="mt-6">
        <TabsList className="justify-start w-full p-1 overflow-x-auto rounded-2xl bg-card sm:w-auto">
          <TabsTrigger value="info" className="rounded-xl">
            Profile
          </TabsTrigger>
          <TabsTrigger value="permissions" className="rounded-xl">
            Permissions
          </TabsTrigger>
          <TabsTrigger value="security" className="rounded-xl">
            Security
          </TabsTrigger>
          <TabsTrigger value="activity" className="rounded-xl">
            Activity
          </TabsTrigger>
        </TabsList>

        {/* Info */}
        <TabsContent value="info" className="mt-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-base font-semibold">Account details</h2>
            <p className="text-xs text-muted-foreground">
              Visible to other admins on the audit trail.
            </p>
            <Separator className="my-4" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="name">Full name</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) =>
                    setProfile({ ...profile, name: e.target.value })
                  }
                  disabled={!editing}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="title">Job title</Label>
                <Input
                  id="title"
                  value={profile.title}
                  onChange={(e) =>
                    setProfile({ ...profile, title: e.target.value })
                  }
                  disabled={!editing}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="email">Work email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) =>
                    setProfile({ ...profile, email: e.target.value })
                  }
                  disabled={!editing}
                  className="mt-1.5"
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input
                  id="phone"
                  value={profile.phone}
                  onChange={(e) =>
                    setProfile({ ...profile, phone: e.target.value })
                  }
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
                  onChange={(e) =>
                    setProfile({ ...profile, bio: e.target.value })
                  }
                  disabled={!editing}
                  className="mt-1.5 resize-none"
                />
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Permissions */}
        <TabsContent value="permissions" className="mt-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <h2 className="text-base font-semibold">Role & permissions</h2>
            <p className="text-xs text-muted-foreground">
              Your current access level across the admin console.
            </p>
            <div className="grid grid-cols-1 gap-3 mt-4 sm:grid-cols-2">
              {[
                {
                  label: "Seller verification",
                  level: "Full access",
                  tone: "primary",
                },
                {
                  label: "Product moderation",
                  level: "Full access",
                  tone: "primary",
                },
                {
                  label: "User management",
                  level: "Full access",
                  tone: "primary",
                },
                {
                  label: "Audit logs",
                  level: "Read & export",
                  tone: "primary",
                },
                {
                  label: "Platform settings",
                  level: "Full access",
                  tone: "primary",
                },
                {
                  label: "Billing & payouts",
                  level: "Read-only",
                  tone: "muted",
                },
              ].map((p) => (
                <div
                  key={p.label}
                  className="flex items-center justify-between p-3 border rounded-xl border-border bg-background/50"
                >
                  <span className="text-sm font-medium">{p.label}</span>
                  <Badge
                    variant="secondary"
                    className={`rounded-full ${
                      p.tone === "primary"
                        ? "bg-primary/15 text-primary"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {p.level}
                  </Badge>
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
                  <KeyRound className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Password</h3>
                  <p className="text-xs text-muted-foreground">
                    Last changed 14 days ago
                  </p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Change password
              </Button>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                    <Smartphone className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Two-factor authentication
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Authenticator app · {twoFA ? "Enabled" : "Disabled"}
                    </p>
                  </div>
                </div>
                <Switch
                  checked={twoFA}
                  onCheckedChange={(v) => {
                    setTwoFA(v);
                    toast.success(v ? "2FA enabled" : "2FA disabled");
                  }}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold">
                      Login email alerts
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      Email me when a new device signs in
                    </p>
                  </div>
                </div>
                <Switch
                  checked={emailAlerts}
                  onCheckedChange={setEmailAlerts}
                />
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2.5">
                <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">Recovery phone</h3>
                  <p className="text-xs text-muted-foreground">
                    Used for emergency account recovery
                  </p>
                </div>
              </div>
              <Button variant="outline" className="w-full mt-4">
                Update recovery number
              </Button>
            </div>
          </div>

          {/* Sessions */}
          <div className="mt-4 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold">Active sessions</h3>
                <p className="text-xs text-muted-foreground">
                  Devices currently signed into your admin account
                </p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                className="text-destructive"
                onClick={() => toast.success("All other sessions signed out")}
              >
                <LogOut className="w-4 h-4" /> Sign out others
              </Button>
            </div>
            <div className="mt-3 divide-y divide-border">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium">
                      {s.device}{" "}
                      {s.current && (
                        <Badge className="ml-2 rounded-full bg-primary/15 text-primary hover:bg-primary/15">
                          This device
                        </Badge>
                      )}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      {s.location} · IP {s.ip} · {s.last}
                    </p>
                  </div>
                  {!s.current && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toast.success("Session revoked")}
                    >
                      Revoke
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Activity */}
        <TabsContent value="activity" className="mt-4">
          <div className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center h-9 w-9 rounded-xl bg-primary/10 text-primary">
                <History className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-semibold">Your recent actions</h3>
                <p className="text-xs text-muted-foreground">
                  A snapshot of moderation activity by your account
                </p>
              </div>
            </div>
            <ol className="mt-4 space-y-3">
              {recentActions.map((a, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 p-3 border rounded-xl border-border bg-background/50"
                >
                  <div className="flex items-center justify-center w-8 h-8 rounded-lg shrink-0 bg-primary/10 text-primary">
                    <a.icon className="w-4 h-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-medium">{a.label}</span>{" "}
                      <span className="text-muted-foreground">
                        — {a.target}
                      </span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      {a.time}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </TabsContent>
      </Tabs>
    </AdminShell>
  );
}
