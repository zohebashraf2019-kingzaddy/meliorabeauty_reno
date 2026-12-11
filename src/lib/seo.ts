import type { Metadata } from "next";
import { site } from "@/data/site";

export function pageMeta({ title, description, path, image = "/images/cassandra-marquez.jpg" }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: path,
      siteName: site.displayName,
      type: "website",
      locale: "en_US",
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title: `${title} | ${site.name}`, description, images: [image] },
  };
}
