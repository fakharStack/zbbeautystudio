import { useEffect, useState } from "react";
import { isOpenAt } from "@/lib/hours";
import { cn } from "@/lib/utils";

/** "Open now" / "Closed now", worked out in the visitor's browser against Pakistan time. */
export function OpenStatus({ className }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenAt(new Date()));
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  if (open === null) return null;

  return (
    <span
      data-testid="open-status"
      className={cn("inline-flex items-center gap-2 text-sm font-medium", className)}
    >
      <span
        aria-hidden="true"
        className={cn("h-2 w-2 rounded-full", open ? "bg-whatsapp" : "bg-clay")}
      />
      {open ? "Open now" : "Closed now"}
    </span>
  );
}
