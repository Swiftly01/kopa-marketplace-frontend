export const metadata = {
  title: "Create Store Profile",
  description:
    "Set up your verified storefront on Kopa Market — add your store name, location and delivery preferences.",
};

import StoreProfileClient from "@/app/components/ui/seller-onboarding/store-profile-client";

export default function Page() {
  return <StoreProfileClient />;
}
