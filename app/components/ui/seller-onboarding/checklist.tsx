import { Check } from "lucide-react";

export default function ChecklistItem({ title, desc }: { title: string; desc: string }) {
  return (
    <li className="flex gap-3">
      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <Check className="w-3 h-3" />
      </div>
      <div>
        <div className="text-xs font-semibold">{title}</div>
        <div className="text-[11px] text-muted-foreground">{desc}</div>
      </div>
    </li>
  );
}