import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";
import { Photo } from "@/components/Photo";
import { SectionHeading, ViewAllLink } from "@/components/home/SectionHeading";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { galleryPhotos } from "@/data/gallery";
import { cn } from "@/lib/utils";

export function GalleryPreview() {
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? undefined : galleryPhotos[index];
  const step = (delta: number) =>
    setIndex((i) => (i === null ? i : (i + delta + galleryPhotos.length) % galleryPhotos.length));

  return (
    <section id="gallery" className="bg-sand">
      <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Gallery" title="A look at the work">
            <p>Mehndi, bridal looks, hair, nails and skin care. Tap a photo to see it larger.</p>
          </SectionHeading>
          <ViewAllLink to="/gallery">View full gallery</ViewAllLink>
        </div>

        <div className="mt-10 columns-2 gap-3 sm:gap-4 md:columns-3">
          {galleryPhotos.map((photo, i) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open photo: ${photo.caption}`}
              className="group relative mb-3 block w-full cursor-pointer break-inside-avoid overflow-hidden rounded-md focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring sm:mb-4"
            >
              <Photo
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                className={cn("w-full", photo.aspect)}
                imgClassName="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute bottom-2 left-2 rounded-sm bg-ivory/90 px-2 py-1 text-xs text-espresso">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted-foreground">
          Sample photos are shown for now. The studio's own photos will replace them soon.
        </p>
      </div>

      <Dialog open={current !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        <DialogContent className="max-w-[min(92vw,34rem)] gap-3 border-0 bg-card p-3">
          <DialogTitle className="px-1 pt-1 font-serif text-xl font-normal">
            {current?.caption ?? "Photo"}
          </DialogTitle>
          <DialogDescription className="sr-only">{current?.alt ?? ""}</DialogDescription>
          {current && (
            <Photo
              key={current.src}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              priority
              className="mx-auto w-fit rounded-sm"
              imgClassName="h-auto max-h-[70vh] w-auto max-w-full"
            />
          )}
          <div className="flex items-center justify-between">
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Previous photo"
              onClick={() => step(-1)}
            >
              <ChevronLeft />
            </Button>
            <span className="text-sm text-muted-foreground">
              {index === null ? "" : `${index + 1} of ${galleryPhotos.length}`}
            </span>
            <Button
              variant="outline"
              size="icon-lg"
              aria-label="Next photo"
              onClick={() => step(1)}
            >
              <ChevronRight />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
