"use client"
import { useMemo, useState } from "react";
import {
  Users,
  Search,
  ShieldCheck,
  ShieldAlert,
  Ban,
  CheckCircle2,
  MoreHorizontal,
  Mail,
  Phone,
  TrendingUp,
  UserPlus,
  Download,
} from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/app/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/components/ui/dropdown-menu";
import { toast } from "sonner";
import AdminShell from "../../admin-shell";



type UserStatus = "active" | "suspended" | "pending" | "banned";
type UserRole = "buyer" | "seller" | "admin";

type ManagedUser = {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
  listings: number;
  trust: number;
  reports: number;
};

const USERS: ManagedUser[] = [
  { id: "u_1024", name: "David Okafor", email: "david.o@gmail.com", phone: "+234 812 345 6789", role: "seller", status: "active", joined: "2025-11-04", listings: 14, trust: 92, reports: 0 },
  { id: "u_1025", name: "Amaka Eze", email: "amaka.e@yahoo.com", phone: "+234 803 211 4567", role: "seller", status: "pending", joined: "2026-04-21", listings: 2, trust: 64, reports: 0 },
  { id: "u_1026", name: "Tunde Bello", email: "tunde@kopa.market", phone: "+234 701 998 1122", role: "admin", status: "active", joined: "2025-08-12", listings: 0, trust: 100, reports: 0 },
  { id: "u_1027", name: "Chioma N.", email: "chioma.n@gmail.com", phone: "+234 815 552 0090", role: "buyer", status: "active", joined: "2026-02-15", listings: 0, trust: 88, reports: 1 },
  { id: "u_1028", name: "Samuel A.", email: "sam.a@hotmail.com", phone: "+234 902 100 4413", role: "seller", status: "suspended", joined: "2025-12-30", listings: 6, trust: 41, reports: 4 },
  { id: "u_1029", name: "Grace Uju", email: "grace.uju@gmail.com", phone: "+234 808 776 5512", role: "buyer", status: "active", joined: "2026-03-08", listings: 0, trust: 76, reports: 0 },
  { id: "u_1030", name: "Ifeanyi K.", email: "ifeanyi.k@gmail.com", phone: "+234 805 332 9981", role: "seller", status: "banned", joined: "2025-10-19", listings: 0, trust: 12, reports: 9 },
  { id: "u_1031", name: "Fatima Yusuf", email: "fatima.y@gmail.com", phone: "+234 813 220 7715", role: "seller", status: "active", joined: "2026-01-22", listings: 22, trust: 95, reports: 0 },
];

const statusStyles: Record<UserStatus, string> = {
  active: "bg-success/15 text-success border-success/20",
  pending: "bg-warning/15 text-warning border-warning/20",
  suspended: "bg-orange-500/15 text-orange-600 border-orange-500/20",
  banned: "bg-destructive/15 text-destructive border-destructive/20",
};

const roleStyles: Record<UserRole, string> = {
  buyer: "bg-muted text-foreground",
  seller: "bg-primary/10 text-primary",
  admin: "bg-foreground text-background",
};

export default function UsersClient() {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<UserStatus | "all">("all");
  const [users, setUsers] = useState<ManagedUser[]>(USERS);

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchesQuery =
        !query ||
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase()) ||
        u.id.toLowerCase().includes(query.toLowerCase());
      const matchesStatus = statusFilter === "all" || u.status === statusFilter;
      return matchesQuery && matchesStatus;
    });
  }, [users, query, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.status === "active").length,
      suspended: users.filter((u) => u.status === "suspended" || u.status === "banned").length,
      pending: users.filter((u) => u.status === "pending").length,
    };
  }, [users]);

  const updateStatus = (id: string, status: UserStatus, label: string) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)));
    toast.success(`${label} successfully`);
  };

  const filters: { label: string; value: UserStatus | "all" }[] = [
    { label: "All", value: "all" },
    { label: "Active", value: "active" },
    { label: "Pending", value: "pending" },
    { label: "Suspended", value: "suspended" },
    { label: "Banned", value: "banned" },
  ];

  return (
    <AdminShell title="User Management" description="Search, suspend, and manage every account on Kopa Market.">
      {/* KPI strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: "Total Users", value: stats.total, icon: Users, tone: "text-foreground" },
          { label: "Active", value: stats.active, icon: CheckCircle2, tone: "text-success" },
          { label: "Pending", value: stats.pending, icon: ShieldAlert, tone: "text-warning" },
          { label: "Suspended", value: stats.suspended, icon: Ban, tone: "text-destructive" },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div
              key={s.label}
              className="rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)]"
            >
              <div className="flex items-center justify-between">
                <p className="text-xs font-medium text-muted-foreground">{s.label}</p>
                <Icon className={`h-4 w-4 ${s.tone}`} />
              </div>
              <p className="mt-2 text-2xl font-bold tracking-tight">{s.value}</p>
            </div>
          );
        })}
      </div>

      {/* Toolbar */}
      <div className="mt-5 rounded-2xl border border-border bg-card p-3 shadow-[var(--shadow-card)] sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 lg:max-w-sm">
            <Search className="absolute w-4 h-4 -translate-y-1/2 pointer-events-none left-3 top-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, email, or ID..."
              className="pl-9"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-muted p-1">
              {filters.map((f) => (
                <button
                  key={f.value}
                  onClick={() => setStatusFilter(f.value)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    statusFilter === f.value
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <Button variant="outline" size="sm" className="gap-1.5">
              <Download className="w-4 h-4" />
              Export
            </Button>
            <Button size="sm" className="gap-1.5 bg-primary text-primary-foreground hover:bg-primary/90">
              <UserPlus className="w-4 h-4" />
              Invite
            </Button>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="mt-5 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="px-4">User</TableHead>
              <TableHead className="hidden md:table-cell">Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="hidden lg:table-cell">Trust</TableHead>
              <TableHead className="hidden xl:table-cell">Listings</TableHead>
              <TableHead className="hidden xl:table-cell">Reports</TableHead>
              <TableHead className="hidden lg:table-cell">Joined</TableHead>
              <TableHead className="px-4 text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => {
              const initials = u.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("");
              return (
                <TableRow key={u.id} className="border-border">
                  <TableCell className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center justify-center text-xs font-semibold rounded-full h-9 w-9 shrink-0 bg-gradient-to-br from-primary/20 to-primary/5 text-primary">
                        {initials}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold truncate">{u.name}</p>
                        <p className="text-xs truncate text-muted-foreground">{u.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">
                    <span
                      className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${roleStyles[u.role]}`}
                    >
                      {u.role}
                    </span>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`capitalize ${statusStyles[u.status]}`}>
                      {u.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-16 overflow-hidden rounded-full bg-muted">
                        <div
                          className={`h-full rounded-full ${
                            u.trust >= 80
                              ? "bg-success"
                              : u.trust >= 50
                                ? "bg-warning"
                                : "bg-destructive"
                          }`}
                          style={{ width: `${u.trust}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-muted-foreground">{u.trust}</span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden text-sm xl:table-cell text-muted-foreground">
                    {u.listings}
                  </TableCell>
                  <TableCell className="hidden xl:table-cell">
                    {u.reports > 0 ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-destructive">
                        <ShieldAlert className="h-3.5 w-3.5" />
                        {u.reports}
                      </span>
                    ) : (
                      <span className="text-xs text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="hidden text-xs lg:table-cell text-muted-foreground">
                    {new Date(u.joined).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="px-4 text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="w-8 h-8">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-48">
                        <DropdownMenuLabel>Account · {u.id}</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => toast.info(`Email sent to ${u.name}`)}>
                          <Mail className="w-4 h-4 mr-2" /> Send email
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toast.info(`Calling ${u.phone}`)}>
                          <Phone className="w-4 h-4 mr-2" /> Call seller
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        {u.status !== "active" && (
                          <DropdownMenuItem
                            onClick={() => updateStatus(u.id, "active", `${u.name} reactivated`)}
                          >
                            <ShieldCheck className="w-4 h-4 mr-2 text-success" /> Reactivate
                          </DropdownMenuItem>
                        )}
                        {u.status !== "suspended" && u.status !== "banned" && (
                          <DropdownMenuItem
                            onClick={() => updateStatus(u.id, "suspended", `${u.name} suspended`)}
                          >
                            <Ban className="w-4 h-4 mr-2 text-orange-500" /> Suspend account
                          </DropdownMenuItem>
                        )}
                        {u.status !== "banned" && (
                          <DropdownMenuItem
                            className="text-destructive focus:text-destructive"
                            onClick={() => updateStatus(u.id, "banned", `${u.name} banned`)}
                          >
                            <Ban className="w-4 h-4 mr-2" /> Permanent ban
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              );
            })}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={8} className="py-12 text-sm text-center text-muted-foreground">
                  No users match your filters.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
        <TrendingUp className="h-3.5 w-3.5" />
        Showing {filtered.length} of {users.length} users
      </p>
    </AdminShell>
  );
}
