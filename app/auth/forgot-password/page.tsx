"use client";
import { useState } from "react";
import { KeyRound, Mail, ArrowRight, ArrowLeft, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/app/components/auth-shell";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Button } from "@/app/components/ui/button";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ROUTES } from "@/app/lib/routes";



export default function Page() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      toast.error("Please enter a valid email address");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setSent(true);
      toast.success("Recovery link sent", {
        description: `Check ${email} for a password reset link.`,
      });
    }, 700);
  };

  return (
    <AuthShell
      variant="login"
      footer={
        <>
          Remembered your password?{" "}
          <Link href={ROUTES.AUTH.LOGIN} className="underline">
            Log in
          </Link>
          .
        </>
      }
    >
      <div className="flex items-center justify-center w-10 h-10 mb-6 rounded-full bg-primary/15 text-primary">
        <KeyRound className="w-5 h-5" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Forgot your password?</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        No worries — enter the email linked to your Kopa Market account and we &apos;ll send you a secure
        reset link.
      </p>

      {sent ? (
        <div className="mt-6 space-y-4">
          <div className="p-4 border rounded-xl border-primary/30 bg-primary/5">
            <div className="flex items-start gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-full shrink-0 bg-primary/15 text-primary">
                <Mail className="w-4 h-4" />
              </div>
              <div className="text-sm">
                <p className="font-semibold text-foreground">Check your inbox</p>
                <p className="mt-1 text-muted-foreground">
                  We sent a password reset link to{" "}
                  <span className="font-medium text-foreground">{email}</span>. The link expires in
                  30 minutes.
                </p>
              </div>
            </div>
          </div>

          <Button
            type="button"
            onClick={() => router.push(ROUTES.AUTH.RESET_PASSWORD)}
            className="w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
          >
            I have the link — continue <ArrowRight className="w-4 h-4 ml-1" />
          </Button>

          <button
            type="button"
            onClick={() => {
              setSent(false);
              setEmail("");
            }}
            className="w-full text-sm text-center text-muted-foreground hover:text-foreground"
          >
            Didn&apos;t receive it? Try a different email
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email address</Label>
            <div className="relative">
              <Mail className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-9"
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={submitting}
            className="w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {submitting ? "Sending link…" : "Send reset link"}
            {!submitting && <ArrowRight className="w-4 h-4 ml-1" />}
          </Button>

          <div className="flex items-start gap-2 p-3 text-xs border rounded-xl border-primary/20 bg-primary/5 text-muted-foreground">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
            <span>
              For your security, the reset link expires in 30 minutes and can only be used once.
            </span>
          </div>

          <Link
            href={ROUTES.AUTH.LOGIN }
            className="flex items-center justify-center gap-1 pt-1 text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to login
          </Link>
        </form>
      )}
    </AuthShell>
  );
}
