"use client"
import { OnboardingShell } from "@/app/components/onboarding-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import ChecklistItem from "@/app/components/ui/seller-onboarding/checklist";
import UploadBox from "@/app/components/ui/seller-onboarding/upload-box";
import { ROUTES } from "@/app/lib/routes";
import { ArrowLeft, ArrowRight, Lightbulb } from "lucide-react";
import { useRouter } from "next/navigation";
import React from 'react'

export default function IduploadClient() {
    const router = useRouter();
  return (
    <OnboardingShell step={2} totalSteps={4} stepLabel="NYSC ID Upload">
      <div className="p-6 border shadow-sm rounded-3xl border-border bg-card sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px] lg:gap-10">
          {/* Left: Form */}
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Upload your NYSC ID</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Please upload clear photos of both the front and back of your valid NYSC
              identification card.
            </p>

            <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2">
              <UploadBox label="Front of ID" />
              <UploadBox label="Back of ID" />
            </div>

            <h2 className="mt-8 text-sm font-semibold">Confirm ID Details</h2>

            <form
              className="mt-3 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                 router.push(ROUTES.SELLER_ONBOARDING.FACE_SCAN);
              
              }}
            >
              <div className="space-y-1.5">
                <Label htmlFor="fullName">Full Name (as on ID)</Label>
                <Input id="fullName" placeholder="e.g. John Doe" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="callup">Call-up Number</Label>
                  <Input id="callup" placeholder="NYSC/..." />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="state">State Code</Label>
                  <Input id="state" placeholder="e.g. LA/23B/..." />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="ppa">PPA / LGA (Optional)</Label>
                <Input id="ppa" placeholder="Place of Primary Assignment" />
              </div>
            </form>
          </div>

          {/* Right: Capture guidance */}
          <aside className="p-5 border rounded-2xl border-border bg-muted/30">
            <div className="flex items-center justify-center w-8 h-8 rounded-full shadow-sm bg-background">
              <Lightbulb className="w-4 h-4" />
            </div>
            <h3 className="mt-4 text-base font-semibold">Capture Guidance</h3>
            <p className="mt-1 text-xs text-muted-foreground">
              Follow these tips to ensure your ID is approved quickly.
            </p>

            <div className="w-full mt-4 border border-dashed aspect-4/3 rounded-xl border-border bg-background/60" />
            <p className="mt-2 text-center text-[11px] text-muted-foreground">
              Example of a clear, well-lit photo
            </p>

            <div className="mt-5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                File Quality Checklist
              </div>
              <ul className="mt-3 space-y-3">
                <ChecklistItem title="Good Lighting" desc="Avoid shadows or glare on the card." />
                <ChecklistItem title="Clear Text" desc="All details must be readable, not blurry." />
                <ChecklistItem
                  title="All Corners Visible"
                  desc="Do not crop or cut off the edges."
                />
              </ul>
            </div>
          </aside>
        </div>

        {/* Footer actions */}
        <div className="flex flex-col-reverse items-stretch justify-between gap-3 pt-6 mt-8 border-t border-border sm:flex-row sm:items-center">
          <Button
            variant="outline"
            className="rounded-xl"
            onClick={() => 
              router.push(ROUTES.SELLER_ONBOARDING.INTRO)
            }
          >
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <p className="hidden text-xs text-center text-muted-foreground sm:block">
            Only physical, original cards are accepted.
          </p>
          <Button
            onClick={() => 
              router.push("/seller-onboarding/face-scan")
            }
            className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Next <ArrowRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>
    </OnboardingShell>
  );
  

}
