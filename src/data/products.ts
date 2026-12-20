// Products sold at the studio. Add a photo by setting `image` to an image URL;
// while it is null the site shows a neat "Photo coming soon" tile.
// Keep `use` to the plain wording printed on the pack. No medical claims.

export const productCategories = [
  "Skin Care",
  "Vitamins & Supplements",
  "Syrups",
  "Other",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  id: string;
  name: string;
  form: string;
  use: string;
  price: number;
  category: ProductCategory;
  image: string | null;
};

export const products: Product[] = [
  {
    id: "qvit-d3",
    name: "QVIT-D3",
    form: "Oral / IM use",
    use: "Vitamin D3",
    price: 240,
    category: "Vitamins & Supplements",
    image: null,
  },
  {
    id: "ada",
    name: "ADA",
    form: "Adapalene 0.1%",
    use: "For active acne",
    price: 400,
    category: "Skin Care",
    image: null,
  },
  {
    id: "acnecare",
    name: "AcneCare",
    form: "Skin care",
    use: "Treat acne & dark spots",
    price: 210,
    category: "Skin Care",
    image: null,
  },
  {
    id: "calplex-c",
    name: "Calplex-C",
    form: "10 sachets",
    use: "Calcium with vitamin C",
    price: 180,
    category: "Vitamins & Supplements",
    image: null,
  },
  {
    id: "lycovit",
    name: "Lycovit",
    form: "Syrup",
    use: "Appetite & growth stimulant",
    price: 320,
    category: "Syrups",
    image: null,
  },
];
