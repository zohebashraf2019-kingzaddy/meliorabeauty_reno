import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Sparkles } from "lucide-react";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { promotion, giveaway, site } from "@/data/site";
import { getService, formatPrice } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Seasonal Specials & Holiday Glow",
  description: "Get holiday-ready at Meliora Beauty in Reno: Korean lash lifts, advanced skin treatments, luxury facials and digital gift cards.",
  path: "/promotions",
});

export default function Promotions() {
  if (!promotion.enabled) notFound();
  const picks = ["korean-lash-lift", "deluxe-signature-facial", "biorepeel-face", "procell-face"].map(getService);
  return (
    <>
      <PageHero eyebrow={promotion.eyebrow} title={promotion.title} intro={promotion.body} image="/images/korean-lash-lift-result-1.jpg" crumbs={[{ name: "Seasonal", href: "/promotions" }]}>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Your Glow <ArrowUpRight className="h-4 w-4" /></a>
        <a href={site.giftCards} target="_blank" rel="noopener noreferrer" className="btn-outline">Send a Gift Card</a>
      </PageHero>
      <section className="container-site py-20 sm:py-28">
        <Reveal><h2 className="display text-4xl sm:text-5xl">The holiday edit</h2></Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {picks.map((s, i) => s && (
            <Reveal key={s.id} delay={i * 0.06} className="card flex flex-col p-7">
              <Sparkles className="h-5 w-5 text-gold" />
              <p className="mt-6 font-serif text-2xl">{s.name}</p>
              <p className="mt-1 text-sm text-espresso/55">{formatPrice(s.price)}</p>
              <p className="mt-3 flex-1 text-sm text-espresso/65">{s.description.split(". ")[0]}.</p>
              <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-6 !px-5 !py-3 !text-[11px]">Book <ArrowUpRight className="h-3.5 w-3.5" /></a>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 rounded-[28px] bg-sand/50 p-8">
          <p className="font-serif text-3xl">Seasonal skincare picks</p>
          <p className="mt-2 text-espresso/65">Colder Reno weather calls for extra hydration and barrier support. Ask Cassandra which GlyMed Plus products suit your skin this season.</p>
          <a href={site.shop} target="_blank" rel="noopener noreferrer" className="btn-outline mt-6">Shop GlyMed Plus <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>

        {giveaway.active && (
          <Reveal className="mt-16 rounded-[32px] bg-espresso p-10 text-ivory sm:p-14">
            <p className="eyebrow !text-nude">Giveaway</p>
            <h2 className="display mt-4 text-5xl">{giveaway.title}</h2>
            <dl className="mt-8 grid gap-6 sm:grid-cols-2">
              <div><dt className="text-xs uppercase tracking-[0.18em] text-nude">Prize</dt><dd className="mt-1">{giveaway.prize}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.18em] text-nude">Eligibility</dt><dd className="mt-1">{giveaway.eligibility}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.18em] text-nude">Deadline</dt><dd className="mt-1">{giveaway.deadline}</dd></div>
              <div><dt className="text-xs uppercase tracking-[0.18em] text-nude">Winner</dt><dd className="mt-1">{giveaway.winnerAnnouncement}</dd></div>
            </dl>
            <ol className="mt-8 list-decimal space-y-1 pl-5 text-ivory/80">{giveaway.howToEnter.map((x) => <li key={x}>{x}</li>)}</ol>
            <p className="mt-6 text-sm text-ivory/55">{giveaway.rules}</p>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">Enter on Instagram</a>
          </Reveal>
        )}
        <p className="mt-10 text-sm text-espresso/55">Prices are standard menu prices. <Link className="underline" href="/services">See the full menu</Link>.</p>
      </section>
      <CTASection />
    </>
  );
}
