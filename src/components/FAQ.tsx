import { Plus } from "lucide-react";

export type QA = { q: string; a: React.ReactNode; text: string };

export default function FAQ({ items }: { items: QA[] }) {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({ "@type": "Question", name: i.q, acceptedAnswer: { "@type": "Answer", text: i.text } })),
  };
  return (
    <div className="divide-y divide-sand border-y border-sand">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      {items.map((i) => (
        <details key={i.q} className="group py-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-2xl leading-snug hover:text-mocha sm:text-[1.75rem] [&::-webkit-details-marker]:hidden">
            {i.q}
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sand transition group-open:rotate-45 group-open:bg-espresso group-open:text-ivory"><Plus className="h-4 w-4" /></span>
          </summary>
          <div className="mt-4 max-w-3xl leading-relaxed text-espresso/70">{i.a}</div>
        </details>
      ))}
    </div>
  );
}
