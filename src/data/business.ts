// Business details for ZB Beauty Studio. Edit this file to update the site.

export const business = {
  name: "ZB Beauty Studio",
  tagline: "Beauty Salon & Makeover Studio, Narowal",
  // Set this to the final website address (no trailing slash), e.g. "https://zbbeautystudio.com".
  // Share-preview image, canonical link and business schema URL switch on once it is set.
  siteUrl: "",
  address: {
    street: "Chan Peer Rd, New Aziz Market",
    city: "Narowal",
    postalCode: "51600",
    country: "Pakistan",
    countryCode: "PK",
  },
  phoneDisplay: "0304 4509383",
  phoneIntl: "+92 304 4509383",
  phoneTel: "+923044509383",
  whatsappNumber: "923044509383",
  email: "zaynbuttofficial@gmail.com",
  hours: {
    label: "Monday to Sunday",
    display: "10:00 AM to 6:00 PM",
    openHour: 10,
    closeHour: 18,
    timeZone: "Asia/Karachi",
  },
  googleRating: 4.7,
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=ZB+Beauty+Studio%2C+Chan+Peer+Rd%2C+New+Aziz+Market%2C+Narowal",
  mapsEmbed:
    "https://www.google.com/maps?q=Chan+Peer+Rd%2C+New+Aziz+Market%2C+Narowal%2C+51600%2C+Pakistan&z=16&output=embed",
  // Leave a link empty until the client provides it; the footer shows it as "coming soon".
  social: [
    { label: "Instagram", url: "" },
    { label: "Facebook", url: "" },
  ],
  bookingGreeting:
    "Assalam o Alaikum, I would like to book an appointment at ZB Beauty Studio.",
} as const;

export const fullAddress = `${business.address.street}, ${business.address.city}, ${business.address.postalCode}, ${business.address.country}`;
