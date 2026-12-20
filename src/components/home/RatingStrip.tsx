import { Star } from "lucide-react";
import { business } from "@/data/business";

export function RatingStrip() {
  const fill = `${(business.googleRating / 5) * 100}%`;
  return (
    <section aria-label="Google rating" className="bg-espresso text-ivory">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-5">
          <p className="font-serif text-6xl leading-none">{business.googleRating}</p>
          <div>
            <div
              role="img"
              aria-label={`${business.googleRating} out of 5 stars`}
              className="relative inline-flex"
            >
              <span className="flex gap-1 text-ivory/25">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </span>
              <span
                className="absolute inset-y-0 left-0 flex gap-1 overflow-hidden text-gold"
                style={{ width: fill }}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="h-5 w-5 shrink-0 fill-current" />
                ))}
              </span>
            </div>
            <p className="mt-1 text-ivory/85">{business.googleRating} on Google</p>
          </div>
        </div>
        <a
          href={business.mapsLink}
          target="_blank"
          rel="noopener noreferrer"
          className="border-b border-gold pb-1 text-[0.95rem] font-medium text-ivory transition-colors hover:text-gold"
        >
          See us on Google Maps
        </a>
      </div>
    </section>
  );
}
