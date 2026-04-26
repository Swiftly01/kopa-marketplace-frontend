"use client"
import { useEffect, useRef, useState } from "react";
import { MailCheck, ArrowRight, RotateCcw, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { AuthShell } from "@/app/components/auth-shell";
import { Button } from "@/app/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/app/components/ui/input-otp";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ROUTES } from "@/app/lib/routes";

const RESEND_SECONDS = 45;

export default function Page() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);
  const [submitting, setSubmitting] = useState(false);
  const intervalRef = useRef<number | null>(null);

  // Demo email — in real app this would come from signup state/query param.
  const email = "you@kopa.market";

  useEffect(() => {
    intervalRef.current = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  const canResend = secondsLeft === 0;

  const handleResend = () => {
    if (!canResend) return;
    toast.success("Verification code resent", {
      description: `A new 6-digit code was sent to ${email}.`,
    });
    setSecondsLeft(RESEND_SECONDS);
    setCode("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) {
      toast.error("Please enter the full 6-digit code");
      return;
    }
    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      toast.success("Email verified successfully");
      router.push("/");
    }, 700);
  };

  return (
    <AuthShell
      variant="signup"
      footer={
        <>
          Didn&pos;t receive an email? Check your spam folder or{" "}
          <Link href={ROUTES.AUTH.SIGNUP} className="underline">
            update your email
          </Link>
          .
        </>
      }
    >
      <div className="flex items-center justify-center w-10 h-10 mb-6 rounded-full bg-primary/15 text-primary">
        <MailCheck className="w-5 h-5" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Verify your email
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        We sent a 6-digit verification code to{" "}
        <span className="font-medium text-foreground">{email}</span>. Enter it
        below to activate your account.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        <div className="flex flex-col items-center gap-2">
          <InputOTP maxLength={6} value={code} onChange={setCode}>
            <InputOTPGroup>
              {[0, 1, 2, 3, 4, 5].map((i) => (
                <InputOTPSlot
                  key={i}
                  index={i}
                  className="h-12 text-lg w-11 sm:h-14 sm:w-12 sm:text-xl"
                />
              ))}
            </InputOTPGroup>
          </InputOTP>
          <p className="text-xs text-muted-foreground">
            Enter the 6-digit code
          </p>
        </div>

        <Button
          type="submit"
          disabled={submitting || code.length !== 6}
          className="w-full h-11 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
        >
          {submitting ? "Verifying…" : "Verify email"}
          {!submitting && <ArrowRight className="w-4 h-4 ml-1" />}
        </Button>

        <div className="p-3 text-sm border rounded-xl border-border bg-muted/40">
          <div className="flex items-center justify-between gap-3">
            <span className="text-muted-foreground">
              Didn&apso;t get the code?
            </span>
            {canResend ? (
              <button
                type="button"
                onClick={handleResend}
                className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Resend code
              </button>
            ) : (
              <span className="font-mono text-xs font-medium text-foreground">
                Resend in{" "}
                {String(Math.floor(secondsLeft / 60)).padStart(2, "0")}:
                {String(secondsLeft % 60).padStart(2, "0")}
              </span>
            )}
          </div>
        </div>

        <div className="flex items-start gap-2 p-3 text-xs border rounded-xl border-primary/20 bg-primary/5 text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <span>
            For your security, this code expires in 10 minutes. Never share it
            with anyone — Kopa Market staff will never ask for it.
          </span>
        </div>

        <p className="pt-1 text-sm text-center text-muted-foreground">
          Wrong email?{" "}
          <Link
            href={ROUTES.AUTH.SIGNUP}
            className="font-semibold text-foreground hover:text-primary"
          >
            Go back
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
