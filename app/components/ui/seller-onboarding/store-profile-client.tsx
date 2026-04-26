"use client";
import { OnboardingShell } from "@/app/components/onboarding-shell";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";
import DeliveryOption from "@/app/components/ui/seller-onboarding/delivery-option";
import { ArrowLeft, BadgeCheck, Camera, ScanFace } from "lucide-react";
import { useRouter } from "next/navigation";

export default function StoreProfileClient() {
  const router = useRouter();
  return (
    <OnboardingShell step={4} totalSteps={4} stepLabel="Store Profile">
      <div className="overflow-hidden border shadow-sm rounded-3xl border-border bg-card">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px]">
          {/* Left: Form */}
          <div className="p-6 sm:p-8 lg:p-10">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Create Store Profile
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Set up your digital storefront. This is how other corps members
              will see you on Kopa Market.
            </p>

            <form
              className="mt-6 space-y-5"
              onSubmit={(e) => {
                e.preventDefault();
                router.push("/");
              }}
            >
              {/* Logo upload */}
              <button
                type="button"
                className="flex flex-col items-center justify-center w-full gap-2 p-6 text-center transition-colors border-2 border-dashed group rounded-2xl border-border bg-muted/20 hover:border-foreground/40 hover:bg-muted/40"
              >
                <div className="flex items-center justify-center w-12 h-12 rounded-full shadow-sm bg-background">
                  <Camera className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="text-sm font-semibold">
                  Upload Store Logo / Photo
                </div>
                <div className="text-[11px] text-muted-foreground">
                  JPG, PNG up to 5MB
                </div>
              </button>

              <div className="space-y-1.5">
                <Label htmlFor="storeName">Store Name</Label>
                <Input id="storeName" placeholder="e.g. Kopa Kicks & Wears" />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>State of Deployment</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select State" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lagos">Lagos</SelectItem>
                      <SelectItem value="abuja">Abuja (FCT)</SelectItem>
                      <SelectItem value="rivers">Rivers</SelectItem>
                      <SelectItem value="kano">Kano</SelectItem>
                      <SelectItem value="oyo">Oyo</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label>LGA / Camp</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select LGA" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ikeja">Ikeja</SelectItem>
                      <SelectItem value="iyana-ipaja">
                        Iyana-Ipaja Camp
                      </SelectItem>
                      <SelectItem value="surulere">Surulere</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="whatsapp">
                  WhatsApp Number{" "}
                  <span className="text-muted-foreground">
                    (Required for buyers to contact you)
                  </span>
                </Label>
                <div className="flex gap-2">
                  <div className="flex items-center px-3 text-sm border rounded-md h-9 border-input bg-background text-muted-foreground">
                    +234
                  </div>
                  <Input
                    id="whatsapp"
                    placeholder="801 234 5678"
                    className="flex-1"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Delivery Preferences</Label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <DeliveryOption
                    id="meetup"
                    title="Camp Meetup"
                    desc="Meet buyers at designated camp areas."
                    defaultChecked
                  />
                  <DeliveryOption
                    id="local"
                    title="Local Delivery"
                    desc="Deliver within your PPA / LGA."
                  />
                </div>
              </div>

              {/* Footer actions */}
              <div className="flex items-center justify-between pt-6 border-t border-border">
                <Button
                  type="button"
                  variant="outline"
                  className="rounded-xl"
                  onClick={() => router.push("/")}
                >
                  <ArrowLeft className="w-4 h-4 mr-1" /> Back
                </Button>
                <Button
                  type="submit"
                  className="rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Submit Profile
                </Button>
              </div>
            </form>
          </div>

          {/* Right: Storefront preview */}
          <aside className="relative flex-col justify-between hidden p-6 bg-foreground text-background lg:flex">
            <div>
              <h3 className="text-lg font-bold leading-tight">
                Your Digital Storefront.
              </h3>
              <p className="mt-1 text-xs text-background/70">
                Verified. Trusted. Ready for business.
              </p>
            </div>

            <div className="flex items-center justify-center flex-1 my-8">
              <div className="w-full p-4 space-y-3 rounded-2xl bg-background/10 backdrop-blur">
                <div className="w-full aspect-video rounded-xl bg-background/15" />
                <div className="w-2/3 h-3 rounded-full bg-background/25" />
                <div className="h-2.5 w-1/2 rounded-full bg-background/15" />
                <div className="flex justify-end">
                  <div className="w-16 h-6 rounded-full bg-background/25" />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-[10px] text-background/70">
              <span className="inline-flex items-center gap-1">
                <BadgeCheck className="w-3 h-3" /> ID Verified
              </span>
              <span className="inline-flex items-center gap-1">
                <ScanFace className="w-3 h-3" /> Face Matched
              </span>
            </div>
          </aside>
        </div>
      </div>
    </OnboardingShell>
  );
}
