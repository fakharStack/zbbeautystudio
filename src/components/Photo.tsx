import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * A photo with a soft loading shimmer behind it. The shimmer fills the reserved space
 * until the picture has arrived, then stops. Give the wrapper its size through
 * `className` (an aspect-* class or fixed size); the image fills it.
 */
export function Photo({
  src,
  alt,
  width,
  height,
  priority = false,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** True only for the first photo a visitor sees: loads at once instead of lazily. */
  priority?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // A cached photo can finish before the page becomes interactive.
    if (ref.current?.complete) setLoaded(true);
  }, []);

  return (
    <span
      data-loaded={loaded}
      className={cn("block overflow-hidden", !loaded && "photo-loading", className)}
    >
      <img
        ref={ref}
        src={src}
        alt={alt}
        width={width}
        height={height}
        decoding="async"
        {...(priority ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        className={cn("block size-full object-cover", imgClassName)}
      />
    </span>
  );
}
