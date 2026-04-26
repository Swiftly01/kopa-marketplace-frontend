import React from 'react'

export default function Tip({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <li className="flex items-start gap-3 p-3 border rounded-xl border-border bg-background">
      <div className="flex items-center justify-center rounded-full h-7 w-7 shrink-0 bg-muted">
        {icon}
      </div>
      <div>
        <div className="text-xs font-semibold">{title}</div>
        <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
          {desc}
        </div>
      </div>
    </li>
  );
}

