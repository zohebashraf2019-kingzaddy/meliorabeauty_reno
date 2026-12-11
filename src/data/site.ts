// Central business information. Edit here and it updates everywhere on the site.

export const site = {
  name: "Meliora Beauty",
  legalName: "Meliora Beauty LLC",
  displayName: "Meliora Beauty Reno",
  tagline: "The Pursuit of Better.",
  slogan: "Beautiful Skin. Elevated Confidence.",
  secondarySlogan: "The Pursuit of Better Skin, Beauty & Confidence.",
  description:
    "Luxury facials, advanced skin treatments, Korean lash lifts, lash extensions and waxing in Reno, Nevada, by licensed advanced esthetician Cassandra Marquez.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://meliorabeautyreno.vercel.app",
  owner: "Cassandra Marquez",
  ownerTitle: "Owner & Licensed Advanced Esthetician",
  phone: "(775) 550-4624",
  phoneHref: "tel:+17755504624",
  // TODO: add Cassandra's business email once confirmed.
  email: "",
  address: {
    street: "507 Casazza Dr, Suite E",
    city: "Reno",
    region: "NV",
    postalCode: "89502",
    country: "US",
    note: "Near Casazza Dr & Colorado River Blvd, by Reno Public Market and Sprouts",
  },
  instagram: "https://www.instagram.com/meliorabeauty_reno/",
  instagramHandle: "@meliorabeauty_reno",
  booking: "https://book.squareup.com/appointments/ipertgdau0g02g/location/L2Z0DEWB4JKP0",
  giftCards: "https://app.squareup.com/gift/1S6SV527F64T9/order",
  shop: "https://glymedplus.com/store/meliorabeauty",
  maps: "https://www.google.com/maps/search/?api=1&query=Meliora+Beauty+507+Casazza+Dr+Suite+E+Reno+NV+89502",
  directions:
    "https://www.google.com/maps/dir/?api=1&destination=507+Casazza+Dr+Suite+E+Reno+NV+89502",
  mapsEmbed:
    "https://www.google.com/maps?q=507+Casazza+Dr+Suite+E,+Reno,+NV+89502&output=embed",
  // TODO: replace with the direct Google review link from Cassandra's Business Profile.
  googleReviews: "https://www.google.com/search?q=Meliora+Beauty+Reno+reviews",
  hours: [
    { day: "Monday", short: "Mo", open: null, close: null },
    { day: "Tuesday", short: "Tu", open: "09:30", close: "17:30" },
    { day: "Wednesday", short: "We", open: "09:30", close: "17:30" },
    { day: "Thursday", short: "Th", open: "09:30", close: "17:30" },
    { day: "Friday", short: "Fr", open: "09:30", close: "17:30" },
    { day: "Saturday", short: "Sa", open: "10:30", close: "15:30" },
    { day: "Sunday", short: "Su", open: null, close: null },
  ] as { day: string; short: string; open: string | null; close: string | null }[],
  // Configurable holiday closures, shown on the contact page and footer while upcoming.
  holidayClosures: [
    { label: "Christmas Eve & Christmas Day", from: "2026-12-24", to: "2026-12-25" },
    { label: "New Year's Eve & New Year's Day", from: "2026-12-31", to: "2027-01-01" },
  ],
  developer: { name: "Nexora Digital LLC", url: "https://www.nexoradigital.live" },
};

export function formatTime(t: string) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const hr = h % 12 === 0 ? 12 : h % 12;
  return `${hr}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export function hoursLabel(open: string | null, close: string | null) {
  return open && close ? `${formatTime(open)} – ${formatTime(close)}` : "Closed";
}

// Seasonal promotion. Set `enabled: false` to hide it everywhere without touching the design.
// Do not publish discounts or giveaways without Cassandra's approval.
export const promotion = {
  enabled: true,
  eyebrow: "The Holiday Edit",
  title: "Your Holiday Glow Starts Here.",
  body: "Lifted lashes, refreshed skin and the gift of self-care, all in one place this season. Book a Korean Lash Lift or advanced skin treatment before the holidays, or send a digital gift card in minutes.",
  highlights: [
    "Korean Lash Lifts",
    "Advanced Skin Treatments",
    "Luxury Facials",
    "Digital Gift Cards",
    "Seasonal Skincare Picks",
  ],
};

// Optional giveaway page. Keep `active: false` until Cassandra approves the prize and rules.
export const giveaway = {
  active: false,
  title: "The Meliora Holiday Glow Giveaway",
  prize: "To be announced",
  eligibility: "Details coming soon.",
  howToEnter: [
    "Follow @meliorabeauty_reno on Instagram",
    "Like the giveaway post",
    "Tag a friend who deserves some self-care",
  ],
  deadline: "To be announced",
  winnerAnnouncement: "Winner announced on Instagram.",
  rules: "Official rules will be published here before the giveaway opens.",
};
