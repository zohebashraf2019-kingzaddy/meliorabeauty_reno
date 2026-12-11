import { Check, ArrowUpRight } from "lucide-react";
import { type Service, formatPrice, packageSavings } from "@/data/services";

export default function PackageCard({ s }: { s: Service }) {
  if (!s.pkg) return null;
  const savings = packageSavings(s);
  const perSession = Math.round(s.price / s.pkg.sessions);
  return (
    <article id={s.id} className={`relative flex h-full scroll-mt-32 flex-col overflow-hidden rounded-[32px] border p-8 transition duration-500 hover:-translate-y-1 ${s.featured ? "border-gold bg-espresso text-ivory shadow-2xl shadow-mocha/20" : "border-sand bg-white/70"}`}>
      {s.featured && <span className="absolute right-6 top-6 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white">Starter Series</span>}
      <p className={`text-[11px] font-semibold uppercase tracking-luxe ${s.featured ? "text-nude" : "text-gold"}`}>{s.pkg.area}</p>
      <p className="mt-5 font-serif text-7xl font-light leading-none">{s.pkg.sessions}<span className="ml-2 text-2xl italic">sessions</span></p>
      <p className="mt-6 font-serif text-4xl">{formatPrice(s.price)}</p>
      <p className={`mt-1 text-sm ${s.featured ? "text-ivory/60" : "text-espresso/55"}`}>≈ {formatPrice(perSession)} per session</p>
      {savings > 0 && (
        <p className={`mt-4 inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold ${s.featured ? "bg-ivory/10 text-nude" : "bg-sand text-mocha"}`}>
          Save {formatPrice(savings)} vs. single sessions
        </p>
      )}
      <ul className={`mt-6 space-y-2 text-sm ${s.featured ? "text-ivory/75" : "text-espresso/70"}`}>
        <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-gold" /> Single session {formatPrice(s.pkg.singleSessionPrice)}</li>
        <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-gold" /> {s.pkg.interval}</li>
        <li className="flex gap-2"><Check className="h-4 w-4 shrink-0 text-gold" /> Paid in full at purchase</li>
      </ul>
      <div className="mt-auto pt-8">
        <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`Book ${s.name} (opens Square in a new tab)`} className={`${s.featured ? "btn-gold" : "btn-primary"} w-full`}>
          Book Series <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </article>
  );
}
