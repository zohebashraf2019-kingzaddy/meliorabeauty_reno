"use client";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { categories, services, type CategorySlug } from "@/data/services";
import ServiceCard from "./ServiceCard";

export default function ServiceDirectory() {
  const [cat, setCat] = useState<CategorySlug | "all">("all");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return services.filter(
      (s) =>
        (cat === "all" || s.category === cat) &&
        (!term || `${s.name} ${s.description} ${s.group ?? ""} ${s.category}`.toLowerCase().includes(term))
    );
  }, [cat, q]);

  return (
    <div>
      <div className="sticky top-[68px] z-30 -mx-5 border-y border-sand bg-ivory/90 px-5 py-4 backdrop-blur-xl sm:-mx-8 sm:px-8 lg:mx-0 lg:rounded-full lg:border lg:px-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <label className="relative flex-1 lg:w-64 lg:flex-none">
            <span className="sr-only">Search treatments</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-espresso/40" aria-hidden />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search treatments…"
              className="w-full rounded-full border border-sand bg-white py-3 pl-11 pr-10 text-sm outline-none transition focus:border-gold"
            />
            {q && (
              <button type="button" onClick={() => setQ("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 text-espresso/50">
                <X className="h-4 w-4" />
              </button>
            )}
          </label>
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0" role="group" aria-label="Filter by category">
            {[{ slug: "all" as const, short: "All" }, ...categories].map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={cat === c.slug}
                onClick={() => setCat(c.slug)}
                className={`shrink-0 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  cat === c.slug ? "bg-espresso text-ivory" : "bg-sand/50 text-espresso/70 hover:bg-sand"
                }`}
              >
                {c.short}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-8 text-sm text-espresso/55" aria-live="polite">
        Showing {list.length} {list.length === 1 ? "treatment" : "treatments"}
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((s) => (
          <ServiceCard key={s.id} s={s} showCategory compact={!s.image} />
        ))}
      </div>
      {list.length === 0 && (
        <div className="card mt-6 p-10 text-center">
          <p className="font-serif text-3xl">No treatments match “{q}”.</p>
          <p className="mt-3 text-espresso/60">Try another word, or call {""}<a className="underline" href="tel:+17755504624">(775) 550-4624</a> and Cassandra will help.</p>
        </div>
      )}
    </div>
  );
}
