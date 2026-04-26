import OverviewClient from "@/app/components/ui/admin-dashboard/overview-client";

export const metadata = {
  title: "Admin Overview",
  description: "Monitor platform health, trust metrics, and moderation queues.",
};
export default function Page() {
  return <OverviewClient />;
}
