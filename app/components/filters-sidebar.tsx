"use client";
import { ShieldCheck } from "lucide-react";
import { Switch } from "@/app/components/ui/switch";
import { Checkbox } from "@/app/components/ui/checkbox";
import { Input } from "@/app/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/app/components/ui/select";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h3 className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">
        {title}
      </h3>
      {children}
    </div>
  );
}

function SelectField({
  label,
  defaultValue,
  options,
}: {
  label: string;
  defaultValue: string;
  options: string[];
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-muted-foreground">{label}</label>
      <Select defaultValue={defaultValue}>
        <SelectTrigger className="h-10 px-3 text-sm font-medium rounded-lg shadow-none border-border bg-card text-foreground hover:border-primary/40">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt} value={opt}>
              {opt}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function FiltersSidebar() {
  return (
    <aside className="space-y-6 rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Filters</h2>
        <button className="text-xs font-medium text-muted-foreground hover:text-primary">
          Clear all
        </button>
      </div>

      {/* Verified sellers */}
      <div className="flex items-center justify-between p-3 border rounded-xl border-border bg-background">
        <div className="flex items-start gap-2">
          <div className="mt-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-primary/15">
            <ShieldCheck className="w-3 h-3 text-primary" />
          </div>
          <div>
            <div className="text-sm font-medium">Verified Sellers</div>
            <div className="text-[11px] text-muted-foreground">
              ID & Face verified only
            </div>
          </div>
        </div>
        <Switch defaultChecked />
      </div>

      <Section title="Location">
        <SelectField
          label="State"
          defaultValue="Lagos State"
          options={[
            "Lagos State",
            "Abuja FCT",
            "Rivers State",
            "Kano State",
            "Oyo State",
          ]}
        />
        <SelectField
          label="LGA / Zone"
          defaultValue="Ikeja"
          options={["Ikeja", "Lekki", "Yaba", "Surulere", "Victoria Island"]}
        />
        <SelectField
          label="Orientation Camp"
          defaultValue="Iyana Ipaja Camp"
          options={[
            "Iyana Ipaja Camp",
            "Kubwa Camp",
            "Nonwa-Tai Camp",
            "Karu Camp",
          ]}
        />
        <SelectField
          label="Community Radius"
          defaultValue="Within 5km"
          options={[
            "Within 1km",
            "Within 5km",
            "Within 10km",
            "Within 25km",
            "Anywhere",
          ]}
        />
      </Section>

      <Section title="Price Range (₦)">
        <div className="flex items-center gap-2">
          <Input placeholder="Min" className="text-center rounded-full" />
          <span className="text-muted-foreground">—</span>
          <Input placeholder="Max" className="text-center rounded-full" />
        </div>
      </Section>

      <Section title="Condition">
        <div className="space-y-2.5">
          {[
            { label: "New", checked: false },
            { label: "Used - Like New", checked: true },
            { label: "Used - Good", checked: false },
          ].map((c) => (
            <label
              key={c.label}
              className="flex cursor-pointer items-center gap-2.5 text-sm"
            >
              <Checkbox defaultChecked={c.checked} />
              <span className="text-foreground">{c.label}</span>
            </label>
          ))}
        </div>
      </Section>
      <div className="flex items-center gap-2 pt-4 border-t border-border">
        <button
          type="button"
          className="flex-1 px-3 py-2 text-xs font-semibold border rounded-xl border-border bg-background text-foreground hover:border-primary/40"
        >
          Reset
        </button>
        <button
          type="button"
          className="flex-1 px-3 py-2 text-xs font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"
        >
          Apply Filters
        </button>
      </div>
    </aside>
  );
}
