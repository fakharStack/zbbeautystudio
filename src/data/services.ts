// Services shown on the homepage. Set `price` to a number (PKR) once the client confirms it;
// while it is null the site shows "Ask on WhatsApp" instead.

export type Service = { name: string; price: number | null };
export type ServiceGroup = { title: string; note: string; items: Service[] };

export const serviceGroups: ServiceGroup[] = [
  {
    title: "Hair",
    note: "Cuts, colour and styling for everyday and for events.",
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
    note: "From a light party look to the full bridal day.",
    items: [
      { name: "Party makeup", price: null },
      { name: "Engagement makeup", price: null },
      { name: "Bridal makeup", price: null },
      { name: "Mehndi application", price: null },
    ],
  },
  {
    title: "Skin & Facials",
    note: "Gentle, clean skin care done at your pace.",
    items: [
      { name: "Facial", price: null },
      { name: "Skin polish", price: null },
      { name: "Threading", price: null },
      { name: "Waxing", price: null },
    ],
  },
  {
    title: "Hands & Feet",
    note: "Neat, tidy and relaxing.",
    items: [
      { name: "Manicure", price: null },
      { name: "Pedicure", price: null },
      { name: "Nail colour", price: null },
    ],
  },
];

export const allServiceNames = serviceGroups.flatMap((g) => g.items.map((i) => i.name));
