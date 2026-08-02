export const siteConfig = {
  name: "Khaam Siraa Resort",
  shortName: "Khaam Siraa",
  tagline: "Where The River Meets Adventure",
  description:
    "A sanctuary in Arunachal Pradesh where gentle waters and spirited adventure meet unhurried, home-style hospitality — an invitation to slow down, if only for a day.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://khaamsiraaresort.com",
  ogImage: "/opengraph-image",
  location: "Arunachal Pradesh, India",
  links: {
    instagram: "https://instagram.com/khaamsiraaresort",
    facebook: "https://facebook.com/khaamsiraaresort",
  },
  contact: {
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+91 98765 43210",
    phoneRaw: (process.env.NEXT_PUBLIC_CONTACT_PHONE || "+919876543210").replace(/\s/g, ""),
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "stay@khaamsiraaresort.com",
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919876543210",
    address: "Khaam Siraa Resort, Arunachal Pradesh, India",
    // Kept precise (not shown as page copy) so the map embed and directions link
    // actually resolve to the right place — see mapsQuery usage in LocationPreview/Footer.
    mapsQuery: "Khaam Siraa Resort, Silapathar, Arunachal Pradesh",
    businessHours: [
      { day: "Reception (Daily)", hours: "7:00 AM - 10:00 PM" },
      { day: "Restaurant", hours: "7:00 AM - 10:30 PM" },
      { day: "Check-in / Check-out", hours: "1:00 PM / 11:00 AM" },
    ],
  },
  // Placeholder pending the real Google Business Profile stats — swap these
  // for the live rating/count once the listing is verified. See GoogleReviews.tsx.
  googleReviews: {
    rating: 4.8,
    count: "150+",
  },
} as const;

export function buildWhatsAppLink(message: string) {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encoded}`;
}

export function buildDirectionsLink() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    siteConfig.contact.mapsQuery
  )}`;
}

export function buildGoogleReviewsLink() {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    siteConfig.contact.mapsQuery
  )}`;
}

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/contact", label: "Contact" },
] as const;
