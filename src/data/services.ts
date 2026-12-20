// Services shown on the homepage. Set `price` to a number (PKR) once the client confirms it;
// while every price in a group is null the site shows "Ask on WhatsApp" instead.
// Photos are samples from Pexels (free licence) until the studio's own photos arrive.
import hairPhoto from "@/assets/gallery-blowdry.jpg.asset.json";
import bridalPhoto from "@/assets/hero-mehndi.jpg.asset.json";
import skinPhoto from "@/assets/service-facial.jpg.asset.json";
import handsPhoto from "@/assets/service-hands.jpg.asset.json";

export type Service = { name: string; price: number | null };
export type ServiceGroup = {
  title: string;
  image: { src: string; alt: string; width: number; height: number };
  items: Service[];
};

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Hair",
    image: {
      src: hairPhoto.url,
      alt: "Hair being blow-dried around a round brush",
      width: 1400,
      height: 2100,
    },
    items: [
      { name: "Haircut & styling", price: null },
      { name: "Blow dry", price: null },
      { name: "Hair colour & highlights", price: null },
      { name: "Hair treatment", price: null },
      { name: "Party hairstyle", price: null },
    ],
  },
  {
    title: "Makeup & Bridal",
    image: {
      src: bridalPhoto.url,
      alt: "Bridal hands with fresh mehndi and gold bangles",
      width: 1400,
      height: 2100,
    },
    items: [
      { name: "Party makeup", price: null },
      { name: "Engagement makeup", price: null },
      { name: "Bridal makeup", price: null },
      { name: "Mehndi application", price: null },
    ],
  },
  {
    title: "Skin & Facials",
    image: {
      src: skinPhoto.url,
      alt: "Facial massage during a skin treatment",
      width: 1400,
      height: 2100,
    },
    items: [
      { name: "Facial", price: null },
      { name: "Skin polish", price: null },
      { name: "Threading", price: null },
      { name: "Waxing", price: null },
    ],
  },
  {
    title: "Hands & Feet",
    image: {
      src: handsPhoto.url,
      alt: "A neatly manicured hand with soft neutral polish",
      width: 1400,
      height: 933,
    },
    items: [
      { name: "Manicure", price: null },
      { name: "Pedicure", price: null },
      { name: "Nail colour", price: null },
    ],
  },
];

export const allServiceNames = serviceGroups.flatMap((g) => g.items.map((i) => i.name));

/** Lowest confirmed price in a group, or null while none is set. */
export function lowestPrice(group: ServiceGroup): number | null {
  const prices = group.items.flatMap((i) => (i.price === null ? [] : [i.price]));
  return prices.length === 0 ? null : Math.min(...prices);
}
