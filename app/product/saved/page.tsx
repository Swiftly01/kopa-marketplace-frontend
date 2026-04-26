export const metadata = {
  title: "Saved Items",
  description:
    "Your wishlist on Kopa Market — keep track of items you love from verified NYSC corps members across Nigeria.",
};

import SavedProductClient from "@/app/components/ui/product/saved-product-client";

export default function Page() {
  return <SavedProductClient />;
}
