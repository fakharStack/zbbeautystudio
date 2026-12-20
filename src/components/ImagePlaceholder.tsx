import { Monogram } from "@/components/Logo";
import { cn } from "@/lib/utils";

/** A clearly marked, on-brand stand-in for a photo the client has not supplied yet. */
export function ImagePlaceholder({
  label = "Photo coming soon",
  compact = false,
  className,
}: {
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={label}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-md bg-sand",
        className,
      )}
    >
      <span className="pointer-events-none absolute inset-1.5 rounded-[3px] border border-gold/50" />
      <span className="flex flex-col items-center gap-2 px-2 text-center">
        <Monogram className={cn("opacity-70", compact ? "h-8 w-8" : "h-12 w-12")} />
        {!compact && (
          <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-muted-foreground">
            {label}
          </span>
        )}
      </span>
    </div>
  );
}
