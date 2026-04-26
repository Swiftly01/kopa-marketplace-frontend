"use client"
import { AuthShell } from "@/app/components/auth-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { ROUTES } from "@/app/lib/routes";
import { ArrowRight, Eye, EyeOff, Lock, LogIn, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function Page() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <AuthShell
      variant="login"
      footer={
        <>
          By logging in, you agree to our{" "}
          <a href="#" className="underline">
            Terms of Service
          </a>{" "}
          and{" "}
          <a href="#" className="underline">
            Privacy Policy
          </a>
          .
        </>
      }
    >
      <div className="flex items-center justify-center w-10 h-10 mb-6 rounded-full bg-muted">
        <LogIn className="w-5 h-5" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Welcome back</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Log in to your Kopa Market account to continue buying and selling.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="space-y-1.5">
          <Label htmlFor="identifier">Email or Phone Number</Label>
          <div className="relative">
            <Mail className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
            <Input
              id="identifier"
              placeholder="Enter email or phone"
              autoComplete="username"
              className="pl-9"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <a href={ROUTES.AUTH.FORGOT_PASSWORD} className="text-xs font-medium text-primary hover:underline">
              Forgot password?
            </a>
          </div>
          <div className="relative">
            <Lock className="absolute w-4 h-4 -translate-y-1/2 left-3 top-1/2 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              autoComplete="current-password"
              className="pr-10 pl-9"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
        </div>

        <Button
          type="submit"
          className="w-full h-11 rounded-xl bg-foreground text-background hover:bg-foreground/90"
        >
          Log in <ArrowRight className="w-4 h-4 ml-1" />
        </Button>

        <div className="relative py-1 text-xs text-center text-muted-foreground">
          <span className="px-2 bg-card">Or log in with</span>
          <div className="absolute left-0 right-0 h-px top-1/2 -z-10 bg-border" />
        </div>

        <Button
          type="button"
          variant="outline"
          className="w-full h-11 rounded-xl border-primary/40 bg-primary/5 text-foreground hover:bg-primary/10"
        >
          <MessageCircle className="w-4 h-4 text-primary" />
          Login with WhatsApp OTP
        </Button>

        <p className="pt-2 text-sm text-center text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href={ROUTES.AUTH.SIGNUP} className="font-semibold text-foreground hover:text-primary">
            Create one
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}