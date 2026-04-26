"use client";
import { OnboardingShell } from "@/app/components/onboarding-shell";
import { Button } from "@/app/components/ui/button";
import Perk from "@/app/components/ui/perk";
import Step from "@/app/components/ui/step";
import { ROUTES } from "@/app/lib/routes";
import {
  ArrowRight,
  BadgeCheck,
  Clock,
  Heart,
  IdCard,
  Lock,
  ScanFace,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function IntroClient() {
  const router = useRouter();
    return (
      <OnboardingShell step={1} totalSteps={4} stepLabel="Verification Overview">
        <div className="p-6 border shadow-sm rounded-3xl border-border bg-card sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
            {/* Left: Steps */}
            <div>
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Seller Identity Verification
              </h1>
              <p className="mt-2 text-sm text-muted-foreground">
                To maintain a safe and trustworthy community for all corps
                members, we require a quick verification process before you can
                list items for sale.
              </p>
  
              <ul className="mt-6 space-y-5">
                <Step
                  icon={<IdCard className="w-4 h-4" />}
                  title="NYSC ID Upload"
                  description="Take a clear photo of your valid NYSC identification card."
                />
                <Step
                  icon={<ScanFace className="w-4 h-4" />}
                  title="Face Scan"
                  description="A quick liveness check to match your face with your ID."
                />
                <Step
                  icon={<UserCheck className="w-4 h-4" />}
                  title="Human Review"
                  description="Our team securely reviews your details within 24 hours."
                />
              </ul>
  
              <p className="flex items-center gap-2 mt-8 text-xs text-muted-foreground">
                <Lock className="h-3.5 w-3.5" />
                Your data is encrypted and never shared.
              </p>
            </div>
  
            {/* Right: Why verify */}
            <div className="flex flex-col items-center justify-center p-6 text-center rounded-2xl bg-muted/40 sm:p-8">
              <div className="flex items-center justify-center w-10 h-10 rounded-full shadow-sm bg-background">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="mt-4 text-xl font-bold sm:text-2xl">Why verify?</h2>
              <p className="max-w-xs mt-2 text-sm text-muted-foreground">
                Completing this one-time process unlocks full seller privileges
                and builds trust with buyers.
              </p>
  
              <div className="grid w-full grid-cols-3 gap-2 mt-6">
                <Perk
                  icon={<BadgeCheck className="w-4 h-4" />}
                  title="Verified Badge"
                  subtitle="Stand out with a badge on your profile"
                />
                <Perk
                  icon={<Heart className="w-4 h-4" />}
                  title="Higher Trust"
                  subtitle="Buyers prefer verified corps members"
                />
                <Perk
                  icon={<Zap className="w-4 h-4" />}
                  title="Faster Sales"
                  subtitle="Verified items sell 3x faster"
                />
              </div>
  
              <div className="flex items-center w-full gap-3 p-3 mt-6 text-left border rounded-xl border-border bg-background">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <div className="text-xs">
                  <div className="font-semibold">Expected Time: ~3 Minutes</div>
                  <div className="text-muted-foreground">
                    Have your physical NYSC ID card ready and ensure you are in a
                    well-lit area.
                  </div>
                </div>
              </div>
            </div>
          </div>
  
          {/* Footer actions */}
          <div className="flex items-center justify-between pt-6 mt-8 border-t border-border">
            <Button asChild variant="outline" className="rounded-xl">
              <Link href="/">Back</Link>
            </Button>
            <Button
              onClick={() => router.push(ROUTES.SELLER_ONBOARDING.ID_UPLOAD)}
              className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </OnboardingShell>
    );
  
}
