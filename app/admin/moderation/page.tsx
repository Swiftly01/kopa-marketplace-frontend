import ModerationClient from "@/app/components/ui/admin-dashboard/moderation-client";

export const metadata = {
  title: "Product Moderation",
  description:
    "Review new listings, handle reports, and manage prohibited items.",
};

export default function Page() {
  return <ModerationClient />;
}
