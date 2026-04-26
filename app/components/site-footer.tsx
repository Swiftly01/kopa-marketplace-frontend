export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-sm sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-foreground text-background text-xs font-bold">
            K
          </div>
          <span className="font-semibold">Kopa Market</span>
          <span className="text-muted-foreground">© 2024 All rights reserved.</span>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-muted-foreground">
          <a href="#" className="hover:text-primary">Safety Guidelines</a>
          <a href="#" className="hover:text-primary">Terms of Service</a>
          <a href="#" className="hover:text-primary">Privacy Policy</a>
          <a href="#" className="hover:text-primary">Support</a>
        </nav>
      </div>
    </footer>
  );
}
