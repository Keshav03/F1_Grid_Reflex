export function Kicker({
  children,
  dot = "bg-grid-red",
}: {
  children: React.ReactNode;
  dot?: string;
}) {
  return (
    <div className="mb-4 flex items-center gap-2.5">
      <div className={`h-2 w-2 ${dot}`} />
      <span className="text-grid-steel text-[10.5px] font-bold tracking-[.2em] uppercase">
        {children}
      </span>
    </div>
  );
}
