import Link from "next/link";
import { site } from "@/data/site";

export default function Breadcrumbs({ items }: { items: { name: string; href: string }[] }) {
  const all = [{ name: "Home", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: site.url + c.href })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-xs uppercase tracking-[0.18em] text-espresso/50">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-2">
        {all.map((c, i) => (
          <li key={c.href} className="flex items-center gap-2">
            {i > 0 && <span aria-hidden>/</span>}
            {i === all.length - 1 ? (
              <span aria-current="page" className="text-espresso/80">{c.name}</span>
            ) : (
              <Link href={c.href} className="hover:text-gold">{c.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
