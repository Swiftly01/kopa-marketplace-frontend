export const metadata = {
  title: "Seller Dashboard",
  description:
    "Manage your Kopa Market listings, track performance, and complete your seller profile.",
};

import SellerDashboardClient from "../components/ui/seller-dashboard/seller-dashboard-client";

export default function Page() {
  return <SellerDashboardClient />;
}
