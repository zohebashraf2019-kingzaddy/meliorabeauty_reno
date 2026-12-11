// Results & behind-the-scenes media. Only Meliora Beauty's own, unretouched photos and videos.
// `source` labels each item so client work is never confused with manufacturer imagery.

export type GalleryItem = {
  id: string;
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  category: "Korean Lash Lifts" | "Facials" | "Behind the Scenes" | "ProCell Microchanneling" | "BioRePeel" | "Lash Extensions";
  source: "Meliora Beauty client" | "Behind the scenes" | "Manufacturer image";
  tall?: boolean;
};

export const gallery: GalleryItem[] = [
  { id: "kll-1", type: "image", src: "/images/korean-lash-lift-result-1.jpg", alt: "Korean lash lift result with lifted, defined natural lashes", caption: "Korean Lash Lift: lifted from the root, no extensions.", category: "Korean Lash Lifts", source: "Meliora Beauty client", tall: true },
  { id: "facial-video", type: "video", src: "/videos/facial-treatment.mp4", poster: "/videos/facial-treatment-poster.jpg", alt: "Cassandra performing a custom facial with hydrojelly mask and gua sha", caption: "Inside a Meliora custom facial: massage, hydrojelly mask and sculpting.", category: "Facials", source: "Behind the scenes", tall: true },
  { id: "kll-2", type: "image", src: "/images/korean-lash-lift-result-2.jpg", alt: "Close-up of Korean lash lift curl and definition", caption: "Korean Lash Lift: a soft, open-eye curl.", category: "Korean Lash Lifts", source: "Meliora Beauty client" },
  { id: "hydrojelly", type: "image", src: "/images/hydrojelly-mask-treatment.jpg", alt: "Hydrojelly mask being removed during a facial", caption: "Hydrojelly mask finish for a cool, dewy glow.", category: "Facials", source: "Behind the scenes" },
  { id: "lash-video", type: "video", src: "/videos/korean-lash-lift.mp4", poster: "/videos/korean-lash-lift-poster.jpg", alt: "Video of a client's finished Korean lash lift", caption: "Korean Lash Lift: the finished look in natural light.", category: "Korean Lash Lifts", source: "Meliora Beauty client", tall: true },
  { id: "kll-3", type: "image", src: "/images/korean-lash-lift-result-3.jpg", alt: "Profile view of lifted natural lashes after a Korean lash lift", caption: "Profile view of a Korean Lash Lift.", category: "Korean Lash Lifts", source: "Meliora Beauty client", tall: true },
  { id: "sculpt", type: "image", src: "/images/advanced-skin-tool.jpg", alt: "Facial sculpting tool used during a treatment", caption: "Sculpting and lymphatic techniques during a facial.", category: "Facials", source: "Behind the scenes" },
  { id: "reset-video", type: "video", src: "/videos/skin-reset-facial.mp4", poster: "/videos/skin-reset-facial-poster.jpg", alt: "Short video of a skin-reset facial in the treatment room", caption: "Resetting skin with a seasonal facial.", category: "Behind the Scenes", source: "Behind the scenes" },
  { id: "massage", type: "image", src: "/images/facial-massage.jpg", alt: "Relaxing facial massage", caption: "Every facial includes time to truly relax.", category: "Facials", source: "Behind the scenes" },
  { id: "hands", type: "image", src: "/images/hand-hydration-treatment.jpg", alt: "Hand and arm massage during a facial", caption: "Luxury hand hydration add-on.", category: "Behind the Scenes", source: "Behind the scenes" },
];

// Add genuine, client-approved before/after pairs here to enable the comparison sliders.
export const beforeAfter: { id: string; before: string; after: string; label: string; source: GalleryItem["source"] }[] = [];
