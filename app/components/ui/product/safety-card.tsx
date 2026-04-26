import React from 'react'

export default function SafetyCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <div className="p-4 border rounded-xl border-border bg-background">
      <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/15 text-primary">
        {icon}
      </div>
      <div className="mt-3 text-sm font-semibold">{title}</div>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}
