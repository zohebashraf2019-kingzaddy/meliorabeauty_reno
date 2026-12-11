import { site } from "@/data/site";
import { services, categories } from "@/data/services";

export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": ["BeautySalon", "LocalBusiness"],
    "@id": site.url + "/#business",
    name: site.displayName,
    legalName: site.legalName,
    description: site.description,
    url: site.url,
    telephone: "+1-775-550-4624",
    image: site.url + "/images/cassandra-marquez.jpg",
    priceRange: "$$",
    founder: { "@type": "Person", name: site.owner, jobTitle: "Licensed Advanced Esthetician" },
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    areaServed: ["Reno, NV", "Sparks, NV", "Northern Nevada"],
    sameAs: [site.instagram],
    openingHoursSpecification: site.hours
      .filter((h) => h.open)
      .map((h) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: h.day, opens: h.open, closes: h.close })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Esthetics Services",
      itemListElement: categories.map((c) => ({
        "@type": "OfferCatalog",
        name: c.name,
        itemListElement: services
          .filter((s) => s.category === c.slug)
          .map((s) => ({
            "@type": "Offer",
            price: s.price,
            priceCurrency: "USD",
            url: `${site.url}/services/${c.slug}#${s.id}`,
            itemOffered: { "@type": "Service", name: s.name, description: s.description },
          })),
      })),
    },
  };
}
