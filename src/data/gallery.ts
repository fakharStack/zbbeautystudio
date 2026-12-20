// Gallery photos. These are sample photos from Pexels (free licence) and should be
// replaced with the studio's own work photos when the client provides them.
import mehndi from "@/assets/gallery-mehndi.jpg";
import blowdry from "@/assets/gallery-blowdry.jpg";
import facial from "@/assets/gallery-facial.jpg";
import nails from "@/assets/gallery-nails.jpg";
import makeup from "@/assets/gallery-makeup.jpg";
import bride from "@/assets/gallery-bride.jpg";
import bridalHair from "@/assets/gallery-bridal-hair.jpg";

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** Tailwind aspect class used for the thumbnail crop. */
  aspect: string;
};

export const galleryPhotos: GalleryPhoto[] = [
  {
    src: mehndi,
    alt: "Detailed mehndi design on both hands",
    caption: "Mehndi",
    width: 1400,
    height: 2100,
    aspect: "aspect-[3/4]",
  },
  {
    src: makeup,
    alt: "Makeup brushes and powders laid out on a cream surface",
    caption: "Makeup",
    width: 1400,
    height: 933,
    aspect: "aspect-[3/2]",
  },
  {
    src: blowdry,
    alt: "Hair being blow-dried around a round brush",
    caption: "Blow dry",
    width: 1400,
    height: 2100,
    aspect: "aspect-[4/5]",
  },
  {
    src: bride,
    alt: "Bride with mehndi on her hands having blush applied",
    caption: "Bridal makeup",
    width: 1400,
    height: 2100,
    aspect: "aspect-[2/3]",
  },
  {
    src: facial,
    alt: "Face mask being brushed on during a facial",
    caption: "Facial",
    width: 1400,
    height: 2098,
    aspect: "aspect-square",
  },
  {
    src: nails,
    alt: "Close-up of hands with a soft nude manicure",
    caption: "Nails",
    width: 1400,
    height: 2100,
    aspect: "aspect-[4/5]",
  },
  {
    src: bridalHair,
    alt: "Bride having her hair set with a tiara",
    caption: "Bridal hair",
    width: 1400,
    height: 2190,
    aspect: "aspect-[3/4]",
  },
];
