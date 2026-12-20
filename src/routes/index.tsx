import { createFileRoute } from "@tanstack/react-router";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ContactSection } from "@/components/home/ContactSection";
import { GalleryPreview } from "@/components/home/GalleryPreview";
import { Hero } from "@/components/home/Hero";
import { ProductsPreview } from "@/components/home/ProductsPreview";
import { RatingStrip } from "@/components/home/RatingStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { business } from "@/data/business";

const title = "ZB Beauty Studio | Beauty Salon & Makeover Studio in Narowal";
const description =
  "Beauty salon in Narowal for hair, makeup, bridal and facials, plus skincare products. Book on WhatsApp. Open daily, 10 AM to 6 PM.";

// Share image, canonical link and schema URL need the final website address
// (business.siteUrl); they are left out until it is set.
const site = business.siteUrl;
const shareImage = site ? `${site}/og-image.png` : "";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: business.name,
  description,
  telephone: business.phoneTel,
  email: business.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: business.address.street,
    addressLocality: business.address.city,
    postalCode: business.address.postalCode,
    addressCountry: business.address.countryCode,
  },
  openingHours: "Mo-Su 10:00-18:00",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:00",
    closes: "18:00",
  },
  ...(site
    ? { url: `${site}/`, logo: `${site}/icon-512.png`, image: shareImage }
    : {}),
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: business.name },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:locale", content: "en_PK" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      ...(site
        ? [
            { property: "og:url", content: `${site}/` },
            { property: "og:image", content: shareImage },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            {
              property: "og:image:alt",
              content: "ZB Beauty Studio, Beauty Salon & Makeover Studio, Narowal",
            },
            { name: "twitter:image", content: shareImage },
          ]
        : []),
    ],
    links: site ? [{ rel: "canonical", href: `${site}/` }] : [],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Index() {
  return (
    <main>
      <Hero />
      <ServicesPreview />
      <ProductsPreview />
      <GalleryPreview />
      <AboutPreview />
      <RatingStrip />
      <ContactSection />
    </main>
  );
}
