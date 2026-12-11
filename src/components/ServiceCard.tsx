import Image from "next/image";
import { Clock, Info, Sparkles, ArrowUpRight, Plus } from "lucide-react";
import { type Service, formatDuration, formatPrice, getCategory } from "@/data/services";

export default function ServiceCard({ s, showCategory = false, compact = false }: { s: Service; showCategory?: boolean; compact?: boolean }) {
  const cat = getCategory(s.category);
  return (
    <article id={s.id} className="card group flex h-full scroll-mt-32 flex-col overflow-hidden transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-mocha/10">
      {!compact && (
        <div className="relative aspect-[5/4] overflow-hidden bg-sand">
          {s.image ? (
            <Image src={s.image} alt={`${s.name} at Meliora Beauty in Reno`} fill sizes="(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#FAF7F2_0%,#E9DDD0_45%,#C5A894_100%)]">
              <span aria-hidden className="absolute -bottom-6 right-4 font-serif text-[140px] italic leading-none text-ivory/60">{s.name.charAt(0)}</span>
              <span aria-hidden className="absolute left-6 top-6 font-serif text-sm uppercase tracking-[0.3em] text-mocha/60">Meliora</span>
            </div>
          )}
          {s.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-ivory/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-mocha backdrop-blur">
              {s.badge}
            </span>
          )}
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {showCategory && cat && <p className="eyebrow mb-3 !text-[10px]">{cat.short}{s.group && s.category !== "treatment-packages" ? ` · ${s.group}` : ""}</p>}
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-serif text-2xl leading-tight sm:text-[1.7rem]">{s.name}</h3>
          <p className="shrink-0 font-serif text-2xl text-mocha">{formatPrice(s.price)}</p>
        </div>
        {s.duration && (
          <p className="mt-2 flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-espresso/55">
            <Clock className="h-3.5 w-3.5" aria-hidden /> {formatDuration(s.duration)}
          </p>
        )}
        <p className="mt-4 text-[15px] leading-relaxed text-espresso/70">{s.description}</p>
        {s.eligibility && (
          <p className="mt-4 flex gap-2 rounded-2xl bg-sand/50 px-4 py-3 text-[13px] leading-snug text-mocha">
            <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {s.eligibility}
          </p>
        )}
        <details className="group/d mt-4 border-t border-sand pt-4">
          <summary className="flex cursor-pointer list-none items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-espresso/70 hover:text-gold [&::-webkit-details-marker]:hidden">
            Treatment details <Plus className="h-4 w-4 transition group-open/d:rotate-45" aria-hidden />
          </summary>
          <div className="mt-4 space-y-4 text-sm leading-relaxed text-espresso/70">
            <div>
              <p className="mb-2 font-semibold text-espresso">{s.category === "advanced-skin-treatments" && s.group === "ProCell Microchanneling" ? "May improve the appearance of" : "Highlights"}</p>
              <ul className="space-y-1.5">
                {s.benefits.map((b) => (
                  <li key={b} className="flex gap-2"><Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden /> {b}</li>
                ))}
              </ul>
            </div>
            <p><span className="font-semibold text-espresso">Ideal for: </span>{s.idealFor}</p>
            {s.preparation && <p><span className="font-semibold text-espresso">Preparation: </span>{s.preparation}</p>}
          </div>
        </details>
        <div className="mt-auto pt-6">
          <a
            href={s.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Book ${s.name} (opens Square booking in a new tab)`}
            className="btn-primary w-full"
          >
            Book This Treatment <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </div>
    </article>
  );
}
