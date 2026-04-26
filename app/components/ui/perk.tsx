export default function Perk({
  icon,
  title,
  subtitle,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}) {
  return (
    <div className="p-3 text-left border rounded-xl border-border bg-background">
      <div className="flex items-center justify-center rounded-full h-7 w-7 bg-muted">
        {icon}
      </div>
      <div className="mt-2 text-xs font-semibold leading-tight">{title}</div>
      <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
        {subtitle}
      </div>
    </div>
  );
}
