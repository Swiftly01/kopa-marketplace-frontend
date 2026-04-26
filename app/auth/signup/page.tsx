"use client"
import { AuthShell } from "@/app/components/auth-shell";
import { Button } from "@/app/components/ui/button";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { ArrowRight, Eye, EyeOff, MessageCircle, UserPlus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

const states = [
  "Lagos",
  "Abuja FCT",
  "Rivers",
  "Kano",
  "Oyo",
  "Enugu",
  "Kaduna",
  "Ogun",
  "Anambra",
  "Plateau",
];


export default function Page() {
  const [role, setRole] = useState<"buyer" | "seller">("buyer");
  const [showPassword, setShowPassword] = useState(false);
  const [sameAsPhone, setSameAsPhone] = useState(false);

  return (
    <AuthShell
      variant="signup"
      footer={
        <>
          By creating an account, you agree to our{" "}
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
        <UserPlus className="w-5 h-5" />
      </div>

      <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
        Create an account
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Join the exclusive marketplace for NYSC corps members.
      </p>

      {/* Role toggle */}
      <div className="inline-flex items-center gap-3 p-1 mt-5 text-sm rounded-full bg-muted">
        <button
          onClick={() => setRole("buyer")}
          className={`rounded-full px-4 py-1.5 font-semibold transition ${
            role === "buyer"
              ? "bg-foreground text-background"
              : "text-muted-foreground"
          }`}
        >
          Buyer
        </button>
        <button
          onClick={() => setRole("seller")}
          className={`rounded-full px-4 py-1.5 font-semibold transition ${
            role === "seller"
              ? "bg-foreground text-background"
              : "text-muted-foreground"
          }`}
        >
          Seller
        </button>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
        }}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" placeholder="John Doe" autoComplete="name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="phone">Phone Number</Label>
            <Input
              id="phone"
              placeholder="+234 …"
              autoComplete="tel"
              inputMode="tel"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="email">Email Address</Label>
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            autoComplete="email"
          />
        </div>

        <div className="space-y-1.5">
          <Label>NYSC State of Deployment</Label>
          <Select>
            <SelectTrigger className="h-10">
              <SelectValue placeholder="Select your state code location" />
            </SelectTrigger>
            <SelectContent>
              {states.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              autoComplete="new-password"
              className="pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              className="absolute -translate-y-1/2 right-3 top-1/2 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        <div className="p-3 border rounded-xl border-primary/30 bg-primary/5">
          <div className="mb-1.5 flex items-center gap-1.5 text-sm font-medium text-primary">
            <MessageCircle className="w-4 h-4" /> WhatsApp Number
            <span className="ml-1 text-[11px] font-normal text-muted-foreground">
              (Optional for buyers)
            </span>
          </div>
          <Input
            placeholder="Same as phone number?"
            disabled={sameAsPhone}
            inputMode="tel"
            className="bg-background"
          />
          <label className="flex items-center gap-2 mt-2 text-xs cursor-pointer text-muted-foreground">
            <Checkbox
              checked={sameAsPhone}
              onCheckedChange={(v) => setSameAsPhone(v === true)}
            />
            Same as phone number
          </label>
        </div>

        <label className="flex items-start gap-2 text-xs cursor-pointer text-muted-foreground">
          <Checkbox className="mt-0.5" />
          <span>
            I consent to being contacted via WhatsApp by verified users for
            trading purposes. I understand Kopa Market advises meeting in public
            spaces (e.g., PPA) and never paying before inspecting items.
          </span>
        </label>

        <Button
          type="submit"
          className="w-full h-11 rounded-xl bg-foreground text-background hover:bg-foreground/90"
        >
          Create account <ArrowRight className="w-4 h-4 ml-1" />
        </Button>

        <div className="relative py-1 text-xs text-center text-muted-foreground">
          <span className="px-2 bg-card">Or continue with</span>
          <div className="absolute left-0 right-0 h-px top-1/2 -z-10 bg-border" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Button type="button" variant="outline" className="h-11 rounded-xl">
            <svg className="w-4 h-4" viewBox="0 0 24 24" aria-hidden>
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.4 14.6 2.5 12 2.5 6.8 2.5 2.6 6.7 2.6 12s4.2 9.5 9.4 9.5c5.4 0 9-3.8 9-9.2 0-.6-.1-1.1-.2-1.6H12z"
              />
            </svg>
            Google
          </Button>
          <Button type="button" variant="outline" className="h-11 rounded-xl">
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              aria-hidden
              fill="currentColor"
            >
              <path d="M16.5 1.5c0 1.2-.5 2.3-1.3 3.1-.9.9-2.2 1.5-3.4 1.4-.1-1.2.5-2.4 1.3-3.2.9-.9 2.3-1.5 3.4-1.3zm4 16.4c-.6 1.4-.9 2-1.7 3.2-1 1.6-2.5 3.6-4.3 3.6-1.6 0-2-1-4.2-1s-2.7 1-4.2 1c-1.8 0-3.2-1.8-4.2-3.4-2.7-4.4-3-9.7-1.3-12.5 1.2-2 3.1-3.2 4.9-3.2 1.8 0 3 1 4.5 1s2.4-1 4.6-1c1.6 0 3.4.9 4.6 2.4-4 2.2-3.4 7.9.3 9.9z" />
            </svg>
            Apple
          </Button>
        </div>

        <p className="pt-2 text-sm text-center text-muted-foreground">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-foreground hover:text-primary"
          >
            Log in
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}
