"use client"
import { Check } from "lucide-react";
import Link from "next/link";

const STEPS = [
  { n: 1, label: "Overview" },
  { n: 2, label: "NYSC ID" },
  { n: 3, label: "Face Scan" },
  { n: 4, label: "Store" },
];

export function OnboardingShell({
  step,
  totalSteps = 4,
  stepLabel,
  children,
}: {
  step: number;
  totalSteps?: number;
  stepLabel: string;
  children: React.ReactNode;
}) {
  const progress = ((step - 1) / (totalSteps - 1)) * 100;
  return (
    <div className="flex flex-col min-h-screen">
      <header className="w-full border-b border-border/60 bg-background/70 backdrop-blur">
        <div className="flex items-center justify-between max-w-6xl px-4 py-4 mx-auto sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex items-center justify-center w-8 h-8 font-bold rounded-full bg-foreground text-background">
              K
            </div>
            <span className="text-sm font-semibold tracking-tight sm:text-base">Kopa Market</span>
          </Link>
          <a
            href="#"
            className="text-xs font-medium text-muted-foreground hover:text-primary sm:text-sm"
          >
            Save & Exit
          </a>
        </div>
      </header>

      {/* Progress bar with step markers */}
      <div className="w-full max-w-3xl px-4 pt-8 mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-2 text-xs font-medium">
          <span className="text-foreground">
            Step {step} of {totalSteps}
          </span>
          <span className="text-muted-foreground">{stepLabel}</span>
        </div>

        <div className="relative px-3 pb-6">
          {/* Track */}
          <div className="absolute h-1 -translate-y-1/2 rounded-full left-3 right-3 top-3 bg-border" />
          {/* Filled track */}
          <div
            className="absolute h-1 transition-all -translate-y-1/2 rounded-full left-3 top-3 bg-primary"
            style={{ width: `calc((100% - 1.5rem) * ${progress / 100})` }}
          />
          {/* Markers — circles centered on the track */}
          <div className="relative flex items-start justify-between">
            {STEPS.slice(0, totalSteps).map((s) => {
              const completed = s.n < step;
              const active = s.n === step;
              return (
                <div key={s.n} className="relative flex flex-col items-center">
                  <div
                    className={[
                      "flex h-6 w-6 items-center justify-center rounded-full border-2 text-[10px] font-bold transition-all",
                      completed
                        ? "border-primary bg-primary text-primary-foreground"
                        : active
                          ? "border-primary bg-background text-primary ring-4 ring-primary/15"
                          : "border-border bg-background text-muted-foreground",
                    ].join(" ")}
                  >
                    {completed ? <Check className="w-3 h-3" /> : s.n}
                  </div>
                  <span
                    className={[
                      "absolute top-8 hidden whitespace-nowrap text-[10px] font-medium sm:block",
                      active ? "text-primary" : completed ? "text-foreground" : "text-muted-foreground",
                    ].join(" ")}
                  >
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <main className="flex items-start justify-center flex-1 px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="w-full max-w-3xl">{children}</div>
      </main>
    </div>
  );
}
