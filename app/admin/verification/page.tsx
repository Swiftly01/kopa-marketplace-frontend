import VerificationClient from "@/app/components/ui/admin-dashboard/verification-client";

export const metadata = {
  title: "Seller Verification Queue",
  description: "Review and process seller onboarding requests.",
};

export default function page() {
  return <VerificationClient/>
}
