import ManageListingClient from "@/app/components/ui/seller-dashboard/manage-listing-client";

export const metadata = {
  title: "Manage Listings",
  description:
    "View, edit, and track the status of all your listings on Kopa Market.",
};

export default function Page() {
  return <ManageListingClient />;
}
