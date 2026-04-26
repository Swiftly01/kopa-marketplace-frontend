import React from 'react'
import { Checkbox } from '../checkbox';

export default function DeliveryOption({
  id,
  title,
  desc,
  defaultChecked,
}: {
  id: string;
  title: string;
  desc: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      htmlFor={id}
      className="flex items-start gap-3 p-3 transition-colors border cursor-pointer rounded-xl border-border bg-background hover:bg-muted/30"
    >
      <Checkbox id={id} defaultChecked={defaultChecked} className="mt-0.5" />
      <div>
        <div className="text-xs font-semibold">{title}</div>
        <div className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
          {desc}
        </div>
      </div>
    </label>
  );
}
