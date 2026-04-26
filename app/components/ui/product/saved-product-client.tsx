import { SiteHeader } from "@/app/components/site-header";
import { ExtendedFooter } from "../extended-footer";
import { items } from "@/app/lib/utils";
import { SavedCard } from "../saved-card";


export default function SavedProductClient() {
    return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <SiteHeader />

      <main className="flex-1">
        <div className="w-full px-4 py-8 mx-auto max-w-7xl sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Saved Items</h1>
              <p className="mt-1 text-sm text-muted-foreground">
                You have <span className="font-semibold text-foreground">{items.length} items</span>{" "}
                in your wishlist.
              </p>
            </div>
            <button className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium border rounded-full border-border bg-card text-foreground hover:border-primary/40">
              Sort by: <span className="font-semibold">Recently Added</span>
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 gap-4 mt-6 sm:grid-cols-2 lg:grid-cols-4">
            {items.map((item) => (
              <SavedCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </main>

      <ExtendedFooter />
    </div>
  );
 
}
