import FaceScanClient from "@/app/components/ui/seller-onboarding/face-scan-client";

export const metadata = {
  title: "Face Scan",
  description:
    "Complete a quick liveness check to verify your identity matches your NYSC ID on Kopa Market.",
};

export default function Page() {
  return <FaceScanClient />;
}
