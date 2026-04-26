"use client"
import { useMemo, useState } from "react";
import { Lock, Eye, EyeOff, ArrowRight, CheckCircle2, Circle, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/app/components/auth-shell";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Button } from "@/app/components/ui/button";
import { Progress } from "@/app/components/ui/progress";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/app/lib/routes";
import Link from "next/link";


function scorePassword(pw: string) {
  let score = 0;
  if (pw.length >= 8) score += 25;
  if (pw.length >= 12) score += 15;
  if (/[A-Z]/.test(pw)) score += 15;
  if (/[a-z]/.test(pw)) score += 15;
  if (/[0-9]/.test(pw)) score += 15;
  if (/[^A-Za-z0-9]/.test(pw)) score += 15;
  return Math.min(score, 100);
}

export default function Page() {
  const router = useRouter();
  const [pw, setPw] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const strength = useMemo(() => scorePassword(pw), [pw]);
  const strengthLabel =
    strength >= 80 ? "Strong" : strength >= 50 ? "Good" : strength > 0 ? "Weak" : "Empty";
  const strengthColor =
    strength >= 80
      ? "text-primary"
      : strength >= 50
        ? "text-amber-500"
        : strength > 0
          ? "text-destructive"
          : "text-muted-foreground";

  const checks = [
    { label: "At least 8 characters", ok: pw.length >= 8 },
    { label: "One uppercase letter", ok: /[A-Z]/.test(pw) },
    { label: "One number", ok: /[0-9]/.test(pw) },
    { label: "One special character", ok: /[^A-Za-z0-9]/.test(pw) },
  ];

  const passwordsMatch = pw.length > 0 && pw === confirm;
  const allChecksPass = checks.every((c) => c.ok);
  const canSubmit = passwordsMatch && allChecksPass;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) {
      if (!passwordsMatch) toast.error("Passwords don't match");
      else toast.error("Please meet all password requirements");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      toast.success("Password updated", {
        description: "You can now log in with your new password.",
      });
      router.push(ROUTES.AUTH.LOGIN);
    }, 700);
  };

  return (
    <AuthShell
      variant="login"
      footer={
        <>
          Need help?{" "}
          <a href="#" className="underline">
            Contact support
          </a>
          .
        </>
      }
    >
      <div className="flex items-center justify-center w-10 h-10 mb-6 rounded-full bg-primary/15 text-primary">
        <Lock className="w-5 h-5" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Set a new password</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Choose a strong password you haven&apos;t used before. You&apos;ll use this to log in to Kopa Market.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="space-y-1.5">
          <Label htmlFor="new-password">New password</Label>
          <div className="relative">
            <Lock className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
            <Input
              id="new-password"
              type={showPw ? "text" : "password"}
              placeholder="Enter new password"
              autoComplete="new-password"
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="pr-10 pl-9"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPw ? "Hide password" : "Show password"}
            >
              {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          {pw.length > 0 && (
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Password strength</span>
                <span className={`font-medium ${strengthColor}`}>{strengthLabel}</span>
              </div>
              <Progress value={strength} className="h-1.5" />
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="confirm-password">Confirm password</Label>
          <div className="relative">
            <Lock className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
            <Input
              id="confirm-password"
              type={showConfirm ? "text" : "password"}
              placeholder="Re-enter new password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="pr-10 pl-9"
            />
            <button
              type="button"
              onClick={() => setShowConfirm((v) => !v)}
              className="absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showConfirm ? "Hide password" : "Show password"}
            >
              {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          {confirm.length > 0 && !passwordsMatch && (
            <p className="text-xs font-medium text-destructive">Passwords don&apos;t match</p>
          )}
        </div>

        <ul className="grid grid-cols-1 gap-1.5 rounded-xl border border-border bg-muted/40 p-3 text-xs sm:grid-cols-2">
          {checks.map((c) => (
            <li key={c.label} className="flex items-center gap-2">
              {c.ok ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              ) : (
                <Circle className="h-3.5 w-3.5 text-muted-foreground" />
              )}
              <span className={c.ok ? "text-foreground" : "text-muted-foreground"}>{c.label}</span>
            </li>
          ))}
        </ul>

        <Button
          type="submit"
          disabled={submitting || !canSubmit}
          className="w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {submitting ? "Updating…" : "Update password"}
          {!submitting && <ArrowRight className="w-4 h-4 ml-1" />}
        </Button>

        <div className="flex items-start gap-2 p-3 text-xs border rounded-xl border-primary/20 bg-primary/5 text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            For security, you&apos;ll be signed out of all other devices after updating your password.
          </span>
        </div>

        <p className="pt-1 text-sm text-center text-muted-foreground">
          Remembered your password?{" "}
          <Link href={ROUTES.AUTH.LOGIN} className="font-semibold text-foreground hover:text-primary">
            Back to login
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
