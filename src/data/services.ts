// Single source of truth for every bookable service.
// Prices, durations and booking links come from Meliora Beauty's Square service menu.
// Each "Book" button opens that exact service in Square Appointments.

const SQ = "https://book.squareup.com/appointments/ipertgdau0g02g/location/L2Z0DEWB4JKP0/services/";

export type CategorySlug =
  | "facials"
  | "advanced-skin-treatments"
  | "treatment-packages"
  | "lash-lifts-tints"
  | "eyelash-extensions"
  | "waxing"
  | "add-ons"
  | "epilfree";

export type Service = {
  id: string;
  category: CategorySlug;
  group?: string; // sub-heading inside a category page (e.g. "Facial Waxing")
  name: string;
  price: number;
  duration: number | null; // minutes
  description: string;
  benefits: string[];
  idealFor: string;
  preparation?: string;
  eligibility?: string;
  bookingUrl: string;
  image?: string;
  featured?: boolean;
  badge?: string;
  pkg?: {
    sessions: number;
    area: string;
    singleSessionPrice: number;
    interval: string;
  };
};

export type Category = {
  slug: CategorySlug;
  name: string;
  short: string;
  eyebrow: string;
  headline: string;
  intro: string;
  image?: string;
  seoTitle: string;
  seoDescription: string;
};

export const categories: Category[] = [
  {
    slug: "facials",
    name: "Luxury Facials",
    short: "Facials",
    eyebrow: "Custom & Corrective",
    headline: "Your Skin Deserves More Than an Ordinary Facial.",
    intro:
      "Every complexion is unique. Our personalized facial experiences combine professional skincare, advanced techniques and restorative relaxation to address your individual skin concerns and goals.",
    image: "/images/signature-facial.jpg",
    seoTitle: "Luxury Custom Facials in Reno, NV",
    seoDescription:
      "Custom, deluxe, dermaplane, microdermabrasion and acne facials in Reno by licensed advanced esthetician Cassandra Marquez. Book online.",
  },
  {
    slug: "advanced-skin-treatments",
    name: "Advanced Skin Treatments",
    short: "Advanced Skin",
    eyebrow: "ProCell & BioRePeel",
    headline: "Renew. Restore. Reveal Your Glow.",
    intro:
      "Advanced treatments designed to support skin rejuvenation and improve the look of texture, uneven tone, fine lines and overall radiance, always planned around a consultation.",
    image: "/images/advanced-skin-tool.jpg",
    seoTitle: "ProCell Microchanneling & BioRePeel in Reno, NV",
    seoDescription:
      "ProCell Microchanneling and BioRePeel treatments in Reno, Nevada. Personalized advanced skin treatments at Meliora Beauty.",
  },
  {
    slug: "treatment-packages",
    name: "Treatment Packages",
    short: "Packages",
    eyebrow: "Skin Renewal Series",
    headline: "Invest in Your Skin Journey.",
    intro:
      "Beautiful-looking skin is a journey. A treatment series offers a consistent, personalized approach to your long-term skincare goals, and a better per-session value.",
    image: "/images/facial-massage.jpg",
    seoTitle: "ProCell & BioRePeel Treatment Packages | Reno",
    seoDescription:
      "Save with ProCell Microchanneling and BioRePeel treatment series at Meliora Beauty in Reno, NV.",
  },
  {
    slug: "lash-lifts-tints",
    name: "Lash Lifts & Tints",
    short: "Lash Lifts",
    eyebrow: "Korean Lash Lift",
    headline: "Effortlessly Beautiful Lashes.",
    intro:
      "Enhance your natural beauty with lifted, curled and defined lashes, customized to complement your features, with no extensions required.",
    image: "/images/korean-lash-lift-result-1.jpg",
    seoTitle: "Korean Lash Lift in Reno, NV",
    seoDescription:
      "Korean Lash Lift, lash tint and brow tint in Reno. Lifted, defined natural lashes by Meliora Beauty.",
  },
  {
    slug: "eyelash-extensions",
    name: "Eyelash Extensions",
    short: "Lash Extensions",
    eyebrow: "Classic · Hybrid · Volume · Wet",
    headline: "Lashes Designed Around You.",
    intro:
      "Custom lash extension sets mapped to your eye shape and lifestyle, from soft classic sets to fuller hybrid, volume and wet-look styles.",
    image: "/images/korean-lash-lift-result-3.jpg",
    seoTitle: "Eyelash Extensions in Reno, NV",
    seoDescription:
      "Custom eyelash extension full sets, fills and removals in Reno, Nevada at Meliora Beauty.",
  },
  {
    slug: "waxing",
    name: "Face & Body Waxing",
    short: "Waxing",
    eyebrow: "Face & Body",
    headline: "Smooth Skin. Effortless Confidence.",
    intro:
      "Precise, comfortable waxing in a calm, private studio, from a quick brow clean-up to a Brazilian.",
    seoTitle: "Brazilian, Brow & Body Waxing in Reno, NV",
    seoDescription:
      "Professional face and body waxing in Reno: brow shaping, Brazilian, bikini, legs, underarms and more at Meliora Beauty.",
  },
  {
    slug: "add-ons",
    name: "Treatment Add-Ons",
    short: "Add-Ons",
    eyebrow: "Enhancements",
    headline: "Make Your Experience Even More Indulgent.",
    intro:
      "Small upgrades that make a big difference. Add an enhancement to your facial when you book, and Cassandra will confirm it pairs well with your treatment.",
    image: "/images/hydrojelly-mask-treatment.jpg",
    seoTitle: "Facial Add-Ons & Enhancements | Meliora Beauty Reno",
    seoDescription:
      "Hydrojelly masks, dermaplaning, hand hydration and facial numbing add-ons at Meliora Beauty in Reno.",
  },
  {
    slug: "epilfree",
    name: "Epilfree Hair Reduction",
    short: "Epilfree",
    eyebrow: "Non-Laser Hair Reduction",
    headline: "Discover a Different Approach to Hair Reduction.",
    intro:
      "Epilfree is a professional, non-laser treatment applied after waxing, designed to help reduce the appearance of unwanted hair over a series of sessions.",
    seoTitle: "Epilfree Hair Reduction in Reno, NV",
    seoDescription:
      "Epilfree non-laser hair reduction with bikini wax at Meliora Beauty in Reno, Nevada.",
  },
];

const facialProcess =
  "Includes consultation, customized cleansing, exfoliation, extractions when appropriate, a targeted mask, relaxing massage and professional finishing products.";

export const services: Service[] = [
  // ───────────── FACIALS ─────────────
  {
    id: "first-time-signature-facial",
    category: "facials",
    name: "First-Time Client Signature Facial",
    price: 135,
    duration: 90,
    featured: true,
    badge: "Start Here",
    description: `The recommended starting point for new clients. Your visit begins with a 10–15 minute consultation to understand your skin, routine and goals, followed by a fully customized facial. ${facialProcess}`,
    benefits: [
      "In-depth skin consultation",
      "Treatment built around your goals",
      "Personalized home-care recommendations",
    ],
    idealFor: "Anyone new to Meliora Beauty, or anyone who wants a full reset and a professional skin plan.",
    eligibility: "For first-time Meliora Beauty clients.",
    bookingUrl: SQ + "XFGYCLJAXN36CDAIBJ5VSFXC",
    image: "/images/signature-facial.jpg",
  },
  {
    id: "signature-custom-facial",
    category: "facials",
    name: "Signature Custom Facial",
    price: 118,
    duration: 60,
    description: `A results-driven facial tailored to how your skin looks and feels on the day. ${facialProcess}`,
    benefits: ["Clearer-looking pores", "Refreshed, hydrated skin", "Fully customized products"],
    idealFor: "Returning clients who want regular, personalized maintenance.",
    bookingUrl: SQ + "H22QTXSXT6JAKE3FMMTCUUL3",
    image: "/images/facial-massage.jpg",
  },
  {
    id: "deluxe-signature-facial",
    category: "facials",
    name: "Deluxe Signature Facial",
    price: 158,
    duration: 90,
    badge: "Most Indulgent",
    description: `The full Meliora experience: extra time for advanced modalities, extended massage and a deeper level of pampering. ${facialProcess}`,
    benefits: ["Extended massage", "Multiple targeted modalities", "Deeply restorative experience"],
    idealFor: "Special occasions, a pre-event glow, or anyone who wants to be fully taken care of.",
    bookingUrl: SQ + "CU3C7NNIFBDFWZZFNLKECBG4",
    image: "/images/hydrojelly-mask-treatment.jpg",
  },
  {
    id: "microdermabrasion-renewal-facial",
    category: "facials",
    name: "Microdermabrasion Renewal Facial",
    price: 138,
    duration: 70,
    description:
      "A customized facial featuring professional microdermabrasion, a mechanical exfoliation that buffs away dull surface buildup to reveal a smoother, more polished-looking complexion.",
    benefits: ["Smoother-looking texture", "Brighter, more even glow", "Helps products absorb"],
    idealFor: "Dull or uneven texture, congested skin, or a pre-event polish.",
    bookingUrl: SQ + "PEXNNGGN7R2RIUFUA2E3WSLJ",
    image: "/images/advanced-skin-tool.jpg",
  },
  {
    id: "dermaplane-glow-facial",
    category: "facials",
    name: "Dermaplane Glow Facial",
    price: 115,
    duration: 50,
    description:
      "Gentle blade exfoliation removes dead skin cells and fine vellus hair (peach fuzz), followed by a customized facial for a soft, luminous finish and smoother makeup application.",
    benefits: ["Instant glow", "Removes peach fuzz", "Smoother makeup application"],
    idealFor: "Anyone wanting a quick, visible glow or a smooth canvas for makeup.",
    bookingUrl: SQ + "VDQJDWHBWW5DOZYGJGZQ3BGD",
    image: "/images/facial-massage.jpg",
  },
  {
    id: "clarifying-acne-facial",
    category: "facials",
    name: "Clarifying Acne Facial",
    price: 148,
    duration: 80,
    description:
      "A focused treatment for breakout-prone skin: deep cleansing, careful extractions and calming, clarifying products, plus guidance on a home routine that supports clearer-looking skin.",
    benefits: ["Thorough extractions", "Calms the look of redness", "Home-care plan for breakout-prone skin"],
    idealFor: "Adults with congested or breakout-prone skin.",
    bookingUrl: SQ + "QQCVPQURSLE2DH6PJK6ARRWB",
    image: "/images/signature-facial.jpg",
  },
  {
    id: "teen-facial",
    category: "facials",
    name: "Teen Facial",
    price: 99,
    duration: 60,
    description:
      "A gentle, educational facial for younger skin, with cleansing, exfoliation, extractions when appropriate, and simple, practical tips for building a healthy routine.",
    benefits: ["Teaches healthy skincare habits", "Gentle, age-appropriate products", "Helps with congestion"],
    idealFor: "Teens ages 13–19.",
    eligibility:
      "Ages 13–19. A parent or legal guardian must remain present for the entire appointment for clients under 18.",
    bookingUrl: SQ + "IPFUG26WUXGXWH2CGEWUP7IQ",
  },

  // ───────────── ADVANCED: PROCELL ─────────────
  {
    id: "procell-face",
    category: "advanced-skin-treatments",
    group: "ProCell Microchanneling",
    name: "ProCell Microchanneling, Face Only",
    price: 270,
    duration: 70,
    featured: true,
    description:
      "ProCell Microchanneling creates tiny micro-channels in the skin and pairs them with professional serums to support the skin's natural renewal process. Your treatment is planned around a consultation and your skin goals.",
    benefits: [
      "Fine lines and wrinkles",
      "Uneven texture and acne scarring",
      "Enlarged-looking pores",
      "Uneven pigmentation and firmness",
    ],
    idealFor: "Adults looking to improve the appearance of texture, fine lines, scarring or tone.",
    preparation: "Cassandra will confirm suitability and share individual pre-care instructions at booking or consultation.",
    bookingUrl: SQ + "ISK4AFUVSCCTC375EDNFG2FF",
    image: "/images/advanced-skin-tool.jpg",
  },
  {
    id: "procell-face-neck-decollete",
    category: "advanced-skin-treatments",
    group: "ProCell Microchanneling",
    name: "ProCell, Face, Neck & Décolleté",
    price: 305,
    duration: 90,
    description:
      "ProCell Microchanneling extended to the neck and décolleté, areas that often show early signs of aging and sun exposure.",
    benefits: ["Treats face, neck and chest", "More even-looking tone across areas", "Supports firmer-looking skin"],
    idealFor: "Clients who want a consistent result from face to chest.",
    preparation: "Cassandra will confirm suitability and share individual pre-care instructions.",
    bookingUrl: SQ + "TLHQ4WRCKTT4FIYDOZD72RQZ",
  },
  {
    id: "procell-deluxe",
    category: "advanced-skin-treatments",
    group: "ProCell Microchanneling",
    name: "ProCell Deluxe, Face, Neck & Décolleté",
    price: 350,
    duration: 120,
    badge: "Includes Microderm + LED",
    description:
      "The most complete ProCell experience. Face, neck and décolleté microchanneling, plus microdermabrasion and LED light therapy.",
    benefits: ["Microdermabrasion included", "LED light therapy included", "Most comprehensive ProCell session"],
    idealFor: "Clients wanting the fullest advanced treatment in one visit.",
    preparation: "Cassandra will confirm suitability and share individual pre-care instructions.",
    bookingUrl: SQ + "BIN5ALG6NM4UDJGGSSJ337SM",
  },
  {
    id: "procell-hair-restoration",
    category: "advanced-skin-treatments",
    group: "ProCell Microchanneling",
    name: "ProCell Hair Restoration Treatment",
    price: 295,
    duration: 75,
    description:
      "ProCell microchanneling applied to the scalp with professional serums, designed to support a healthier-looking scalp and the appearance of fuller hair.",
    benefits: ["Scalp-focused treatment", "Supports fuller-looking hair", "Professional serums"],
    idealFor: "Adults concerned with thinning-looking hair. A consultation is recommended.",
    preparation: "Consult with Cassandra to confirm whether this treatment is right for you.",
    bookingUrl: SQ + "GDOKYXPM72YH52Y7INP76CLU",
  },

  // ───────────── ADVANCED: BIOREPEEL ─────────────
  {
    id: "biorepeel-face",
    category: "advanced-skin-treatments",
    group: "BioRePeel",
    name: "BioRePeel, Face Only",
    price: 210,
    duration: 45,
    featured: true,
    description:
      "BioRePeel is a professional chemical exfoliation treatment designed to support a brighter, smoother complexion with improved-looking texture, tone and radiance.",
    benefits: ["Brighter-looking skin", "Smoother texture", "More even-looking tone"],
    idealFor: "Dull, uneven or textured skin. Often booked as a series.",
    preparation:
      "Discontinue retinol and exfoliation 7 days before treatment. Cassandra will confirm individual guidance.",
    bookingUrl: SQ + "JQ7N5VATLK3R3GNTHCSJHPJP",
  },
  {
    id: "biorepeel-face-neck-decollete",
    category: "advanced-skin-treatments",
    group: "BioRePeel",
    name: "BioRePeel, Face, Neck & Décolleté",
    price: 245,
    duration: 45,
    description: "BioRePeel extended to the neck and décolleté for a consistent, refreshed look.",
    benefits: ["Treats face, neck and chest", "Brighter, smoother-looking skin", "More even tone"],
    idealFor: "Clients wanting a unified glow from face to chest.",
    preparation:
      "Discontinue retinol and exfoliation 7 days before treatment. Cassandra will confirm individual guidance.",
    bookingUrl: SQ + "CXN7FGZJURPCDJ5S3Y5BQM4U",
  },
  {
    id: "biorepeel-deluxe",
    category: "advanced-skin-treatments",
    group: "BioRePeel",
    name: "BioRePeel Deluxe, Face, Neck & Décolleté",
    price: 285,
    duration: 90,
    badge: "Deluxe",
    description:
      "A longer, more indulgent BioRePeel session for the face, neck and décolleté, with extra time for care and pampering.",
    benefits: ["Extended treatment time", "Face, neck and chest", "Restorative experience"],
    idealFor: "Clients who want results and relaxation in one visit.",
    preparation:
      "Discontinue retinol and exfoliation 7 days before treatment. Cassandra will confirm individual guidance.",
    bookingUrl: SQ + "3DREVFC73J27LJEOQDQOJHCQ",
  },

  // ───────────── PACKAGES ─────────────
  ...(
    [
      ["procell-3-face", "ProCell Microchanneling Series", "3 ProCell Face Treatments", 750, 3, "Face", 270, "YI5HFZT4CVPKHJMPJTAX3OZH"],
      ["procell-6-face", "ProCell Microchanneling Series", "6 ProCell Face Treatments", 1440, 6, "Face", 270, "JOZYFFCP7QUMKAESQVBKAX26"],
      ["procell-3-fnd", "ProCell Microchanneling Series", "3 ProCell Face, Neck & Décolleté Treatments", 915, 3, "Face, Neck & Décolleté", 305, "H7P7LYOSIZR36XZTOXYN4MAG"],
      ["procell-6-fnd", "ProCell Microchanneling Series", "6 ProCell Face, Neck & Décolleté Treatments", 1755, 6, "Face, Neck & Décolleté", 305, "TS7SDCQE3KNLC62VJRJDSVGS"],
      ["biorepeel-4-face", "BioRePeel Series", "4 BioRePeel Face Treatments", 760, 4, "Face", 210, "MILWRHYBIW7CJROTB2DR57HG"],
      ["biorepeel-6-face", "BioRePeel Series", "6 BioRePeel Face Treatments", 1080, 6, "Face", 210, "IRFTR7RZSBPQ7MYHWM2UVCTY"],
      ["biorepeel-4-fnd", "BioRePeel Series", "4 BioRePeel Face, Neck & Décolleté Treatments", 885, 4, "Face, Neck & Décolleté", 245, "RPZKWWBYVMUO3ANCQXV5FTXC"],
      ["biorepeel-6-fnd", "BioRePeel Series", "6 BioRePeel Face, Neck & Décolleté Treatments", 1250, 6, "Face, Neck & Décolleté", 245, "WY4CO2XJJ2NMBFLHLWOVOW2B"],
    ] as const
  ).map(([id, group, name, price, sessions, area, single, code]): Service => {
    const isBio = group.startsWith("Bio");
    return {
      id,
      category: "treatment-packages",
      group,
      name,
      price,
      duration: null,
      featured: id === "procell-3-face" || id === "biorepeel-4-face",
      description: `A series of ${sessions} ${isBio ? "BioRePeel" : "ProCell Microchanneling"} treatments (${area.toLowerCase()}), paid in full at purchase, for consistent progress toward your skin goals.`,
      benefits: [`${sessions} sessions`, area, "Consistent, planned progress"],
      idealFor: isBio
        ? "Clients committed to brighter, smoother-looking skin over several weeks."
        : "Clients working on texture, fine lines, scarring or tone over time.",
      eligibility:
        "Series must be paid in full at purchase. Cancelling or rescheduling with less than 24 hours' notice forfeits that session.",
      bookingUrl: SQ + code,
      pkg: {
        sessions,
        area,
        singleSessionPrice: single,
        interval: isBio
          ? "Typically every 2–4 weeks"
          : "Spacing recommended by Cassandra at your consultation",
      },
    };
  }),

  // ───────────── LASH LIFTS & TINTS ─────────────
  {
    id: "korean-lash-lift",
    category: "lash-lifts-tints",
    name: "Korean Lash Lift",
    price: 125,
    duration: 75,
    featured: true,
    badge: "Signature Service",
    description:
      "A Korean Lash Lift lifts your natural lashes from the root for a customized curl and definition that opens up the eyes, without extensions, glue or daily curling.",
    benefits: ["Lifted from the root", "Natural, defined look", "No extensions to maintain"],
    idealFor: "Anyone with straight or downward lashes who wants low-maintenance definition.",
    preparation: "Arrive with clean lashes, free of mascara and eye makeup.",
    bookingUrl: SQ + "TOSMJ6VU2BUZJZFOHVN52SWV",
    image: "/images/korean-lash-lift-result-1.jpg",
  },
  {
    id: "lash-tint",
    category: "lash-lifts-tints",
    name: "Lash Tint",
    price: 22,
    duration: 10,
    description: "Semi-permanent tint that darkens lashes from root to tip for a mascara-like look.",
    benefits: ["Darker-looking lashes", "Pairs beautifully with a lift", "Quick appointment"],
    idealFor: "Light or fair lashes, or as a finishing touch to a lash lift.",
    bookingUrl: SQ + "ONEJD2PRLN5L6NF64NUY7MPL",
  },
  {
    id: "brow-tint",
    category: "lash-lifts-tints",
    name: "Brow Tint",
    price: 22,
    duration: 10,
    description: "Semi-permanent tint that adds depth and definition to your brows.",
    benefits: ["Fuller-looking brows", "Defines shape", "Quick appointment"],
    idealFor: "Light, sparse-looking or uneven-toned brows.",
    bookingUrl: SQ + "O2GNUWD2Y7CBSJOBI7P2YV37",
  },

  // ───────────── LASH EXTENSIONS ─────────────
  {
    id: "lash-extension-full-set",
    category: "eyelash-extensions",
    name: "Full Set of Lash Extensions",
    price: 250,
    duration: 150,
    featured: true,
    description:
      "A custom full set designed around your eye shape and the look you love: classic, hybrid, volume or wet-look styles.",
    benefits: ["Custom lash mapping", "Classic, hybrid, volume or wet styles", "Wake up ready"],
    idealFor: "New extension clients, or anyone whose set has grown out.",
    preparation: "Arrive with clean lashes, free of mascara and eye makeup.",
    bookingUrl: SQ + "OUQY5X4QSTUEP7BWR5PNY44W",
  },
  {
    id: "lash-fill-2-week",
    category: "eyelash-extensions",
    name: "2-Week Lash Extension Fill",
    price: 80,
    duration: 60,
    description: "Maintenance fill to keep your set full and fresh, two weeks after your last appointment.",
    benefits: ["Keeps your set full", "Replaces natural shedding", "Fresh look between visits"],
    idealFor: "Established Meliora Beauty extension clients.",
    eligibility: "For established clients only.",
    bookingUrl: SQ + "7RBDEBRL6DM67TYBW4VF6HKK",
  },
  {
    id: "lash-fill-3-week",
    category: "eyelash-extensions",
    name: "3-Week Lash Extension Fill",
    price: 105,
    duration: 90,
    description: "A fuller maintenance fill for sets at around three weeks of growth.",
    benefits: ["Restores fullness", "Extra time for detail", "Fresh, even set"],
    idealFor: "Established Meliora Beauty extension clients.",
    eligibility: "For established clients only.",
    bookingUrl: SQ + "6NJKWMLPDPTFMCC3TINVO5C4",
  },
  {
    id: "lash-fill-mini",
    category: "eyelash-extensions",
    name: "Mini Lash Extension Fill",
    price: 45,
    duration: 35,
    description: "A quick touch-up for a set that is still mostly full.",
    benefits: ["Quick refresh", "Ideal before an event", "Budget-friendly touch-up"],
    idealFor: "Established clients with a mostly full set.",
    eligibility:
      "At least 50% of extensions must remain. Mini fills are not a substitute for regular maintenance appointments.",
    bookingUrl: SQ + "S6QICDIL3YCHIYFRNGVBD2ZY",
  },
  {
    id: "lash-extension-removal",
    category: "eyelash-extensions",
    name: "Lash Extension Removal",
    price: 30,
    duration: 20,
    description: "Safe, gentle professional removal of lash extensions to protect your natural lashes.",
    benefits: ["Protects natural lashes", "Gentle professional products", "Quick appointment"],
    idealFor: "Anyone ready to take a break from extensions.",
    bookingUrl: SQ + "M2GZXLZM5IPZPMK3DKBOY7MR",
  },

  // ───────────── WAXING: FACE ─────────────
  ...(
    [
      ["brow-wax-shaping", "Brow Wax Shaping", 28, 30, "FZ3PJFTKAO5ARI4ECXK3VLHG", "Full brow design and shaping to frame your face.", undefined],
      ["brow-wax-clean-up", "Brow Wax Clean-Up", 22, 15, "UAMIAMCDUUH322A2HNNFP6J5", "Maintains your existing brow shape between shapings.", "For established clients returning every 2–3 weeks."],
      ["upper-lip-wax", "Upper Lip Wax", 12, 10, "6BBMRUPX23LDOOQYO4ZIGXM3", "Quick, precise removal of upper-lip hair.", undefined],
      ["chin-wax", "Chin Wax", 17, 10, "XE3HKF35DWNQ3REFJQ6PHMLI", "Smooth removal of chin hair.", undefined],
      ["nose-wax", "Nose Wax", 14, 10, "I326SV3T2S7RRZ6EDBR576UZ", "Tidy removal of visible nostril hair.", undefined],
      ["ear-wax", "Ear Wax", 16, 10, "TIL36G6NX3NPR43EQH2AC2DQ", "Gentle removal of visible ear hair.", undefined],
      ["full-face-wax", "Full Face Wax", 60, 25, "VBLHPQE4HYU6NSUZND3VEMUT", "Complete facial waxing for a smooth, polished finish.", undefined],
      ["full-face-wax-deluxe", "Full Face Wax Deluxe", 72, 40, "2NQXFKC2RQCQ7TRRYP2MVOR4", "Full face waxing with extra time for soothing care.", undefined],
    ] as const
  ).map(([id, name, price, duration, code, description, eligibility]): Service => ({
    id,
    category: "waxing",
    group: "Facial Waxing",
    name,
    price,
    duration,
    description,
    benefits: ["Smooth, clean finish", "Precise technique", "Calm, private studio"],
    idealFor: "Anyone wanting smooth, tidy results.",
    eligibility,
    bookingUrl: SQ + code,
    featured: id === "brow-wax-shaping",
  })),

  // ───────────── WAXING: BODY ─────────────
  ...(
    [
      ["brazilian-wax", "Brazilian Wax", 72, 25, "EXUS2AYWEDWSN4V4L7YI45D4", "Complete hair removal in the bikini area, front to back, in a comfortable, judgment-free setting.", undefined],
      ["brazilian-maintenance-wax", "Brazilian Maintenance Wax", 58, 20, "4RNAKSIGH7L7Q53UEXFEQXBV", "A quicker Brazilian for regular clients on a consistent schedule.", "For established clients returning every 4–6 weeks."],
      ["bikini-wax", "Bikini Wax", 38, 20, "SYKMGH2ZFB7744IPE6CHA7HH", "Tidies the bikini line for a clean, swim-ready look.", undefined],
      ["underarm-wax", "Underarm Wax", 28, 15, "WICNPYXKXQ4SKGIPMQLJ3XQZ", "Smooth underarms that stay smoother for longer than shaving.", undefined],
      ["half-leg-wax", "Half Leg Wax", 62, 35, "5GKFVYQFFREO2Y2KUZQX65PU", "Upper or lower leg waxing.", undefined],
      ["full-leg-wax", "Full Leg Wax", 88, 50, "FOJMEXABUEA7O7K4BVYXBDYB", "Smooth legs from ankle to upper thigh.", undefined],
    ] as const
  ).map(([id, name, price, duration, code, description, eligibility]): Service => ({
    id,
    category: "waxing",
    group: "Body Waxing",
    name,
    price,
    duration,
    description,
    benefits: ["Smooth, longer-lasting results", "Precise technique", "Private, comfortable studio"],
    idealFor: "Anyone wanting smooth, low-maintenance skin.",
    eligibility,
    bookingUrl: SQ + code,
    featured: id === "brazilian-wax",
  })),

  // ───────────── ADD-ONS ─────────────
  {
    id: "luxury-hand-hydration",
    category: "add-ons",
    name: "Luxury Hand Hydration Treatment",
    price: 10,
    duration: 10,
    description: "A nourishing hand treatment while your facial works its magic.",
    benefits: ["Softer-feeling hands", "Extra relaxation"],
    idealFor: "Adding to any facial.",
    bookingUrl: SQ + "BWHBBDIBPHYTKTQPDFPHP5Z7",
    image: "/images/hand-hydration-treatment.jpg",
  },
  {
    id: "dermaplane-add-on",
    category: "add-ons",
    name: "Dermaplane Add-On",
    price: 40,
    duration: 25,
    description: "Add dermaplaning to your facial to remove peach fuzz and dead skin for an extra-smooth finish.",
    benefits: ["Removes peach fuzz", "Smoother makeup application"],
    idealFor: "Adding to a compatible facial. Compatibility confirmed by Cassandra.",
    bookingUrl: SQ + "WNYTRMH5J7H46TMV2Y6GGGXB",
  },
  {
    id: "hydrojelly-mask",
    category: "add-ons",
    name: "Hydrojelly Mask",
    price: 22,
    duration: 10,
    description: "A cooling, peel-off jelly mask that seals in your treatment for a plump, dewy finish.",
    benefits: ["Cooling and soothing", "Dewy, hydrated look"],
    idealFor: "Adding to any facial.",
    bookingUrl: SQ + "VMHDKLQB2NEH4YOJ64VCCUJ7",
    image: "/images/hydrojelly-mask-treatment.jpg",
  },
  {
    id: "facial-numbing",
    category: "add-ons",
    name: "Facial Numbing",
    price: 20,
    duration: 20,
    description: "Topical numbing applied before select advanced treatments for added comfort.",
    benefits: ["Added comfort", "Ideal before advanced treatments"],
    idealFor: "Clients booking select advanced treatments. Compatibility confirmed by Cassandra.",
    bookingUrl: SQ + "Q2H6TBRP6RDJYYRGJJZAA3NI",
  },

  // ───────────── EPILFREE ─────────────
  {
    id: "epilfree-bikini-with-wax",
    category: "epilfree",
    name: "Epilfree Treatment, Bikini with Wax",
    price: 100,
    duration: 30,
    featured: true,
    description:
      "A bikini wax followed by the Epilfree professional non-laser treatment, designed to help reduce the appearance of unwanted hair over a series of sessions. Results, treatment frequency and suitability vary from person to person.",
    benefits: ["Non-laser approach", "Paired with your wax", "Gradual, series-based results"],
    idealFor: "Waxing clients interested in reducing the look of regrowth over time.",
    preparation: "Ask Cassandra about treatment frequency and whether Epilfree is right for you.",
    bookingUrl: SQ + "RNYE2QHLJLWCM7IELZFIRQ4U",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const servicesIn = (slug: CategorySlug) => services.filter((s) => s.category === slug);
export const getService = (id: string) => services.find((s) => s.id === id);

export function formatPrice(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}
export function formatDuration(min: number | null) {
  if (!min) return "";
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} hr ${m} min` : `${h} hr${h > 1 ? "s" : ""}`;
}
export function packageSavings(s: Service) {
  if (!s.pkg) return 0;
  return s.pkg.sessions * s.pkg.singleSessionPrice - s.price;
}
