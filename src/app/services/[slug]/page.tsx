import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, Info, ShieldCheck } from "lucide-react";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import PackageCard from "@/components/PackageCard";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import CTASection from "@/components/CTASection";
import { categories, getCategory, servicesIn, getService, formatPrice, formatDuration, type CategorySlug, type Service } from "@/data/services";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) return {};
  return pageMeta({ title: c.seoTitle, description: c.seoDescription, path: `/services/${c.slug}`, image: c.image });
}

function groupBy(list: Service[]) {
  const map = new Map<string, Service[]>();
  list.forEach((s) => map.set(s.group ?? "", [...(map.get(s.group ?? "") ?? []), s]));
  return Array.from(map.entries());
}

const Disclaimer = () => (
  <p className="flex gap-2 text-xs leading-relaxed text-espresso/55">
    <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
    Individual results vary depending on skin condition, treatment plan and other individual factors. Treatments are not suitable for everyone; a consultation confirms what is right for you.
  </p>
);

function Intro({ slug }: { slug: CategorySlug }) {
  switch (slug) {
    case "facials": {
      const f = getService("first-time-signature-facial")!;
      return (
        <Reveal className="mb-16 grid items-center gap-10 overflow-hidden rounded-[32px] bg-espresso text-ivory lg:grid-cols-2">
          <div className="relative min-h-[320px] self-stretch">
            <Image src="/images/facial-massage.jpg" alt="Signature facial massage" fill sizes="(min-width:1024px) 45vw, 92vw" className="object-cover" />
          </div>
          <div className="p-8 sm:p-12">
            <p className="eyebrow !text-nude">Recommended for new clients</p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">{f.name}</h2>
            <p className="mt-3 font-serif text-2xl text-nude">{formatPrice(f.price)} · {formatDuration(f.duration)}</p>
            <p className="mt-5 text-ivory/70">Begins with a 10–15 minute consultation, then a fully customized treatment: cleansing, exfoliation, extractions when appropriate, mask, massage and professional finishing products, plus a home-care plan.</p>
            <a href={f.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-gold mt-8">Book Your First Facial <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </Reveal>
      );
    }
    case "advanced-skin-treatments":
      return (
        <div className="mb-16 grid gap-6 lg:grid-cols-2">
          <Reveal className="card p-8 sm:p-10">
            <p className="eyebrow">How ProCell works</p>
            <h2 className="display mt-4 text-4xl">ProCell Microchanneling</h2>
            <p className="mt-4 leading-relaxed text-espresso/70">
              ProCell uses a professional device to create controlled micro-channels in the skin, which signal the skin's natural renewal response, while professional serums are applied to support the treatment. Every plan starts with a conversation about your goals, skin history and timeline.
            </p>
            <p className="mt-5 text-sm font-semibold">May improve the appearance of:</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-espresso/70">
              {["Fine lines & wrinkles", "Uneven texture", "Acne scarring", "Enlarged pores", "Uneven pigmentation", "Skin firmness", "Overall complexion"].map((b) => (
                <li key={b} className="flex gap-2"><span className="text-gold">✦</span>{b}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1} className="card p-8 sm:p-10">
            <p className="eyebrow">Professional exfoliation</p>
            <h2 className="display mt-4 text-4xl">Reveal a brighter, smoother complexion.</h2>
            <p className="mt-4 leading-relaxed text-espresso/70">
              BioRePeel is a professional chemical exfoliation treatment designed to support improved-looking texture, tone and radiance. It's often booked as a series every two to four weeks.
            </p>
            <p className="mt-5 flex gap-2 rounded-2xl bg-sand/50 px-4 py-3 text-sm text-mocha">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" /> Before BioRePeel: discontinue retinol and exfoliation 7 days prior, unless Cassandra advises otherwise.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/services/treatment-packages" className="btn-outline">View Series Packages</Link>
            </div>
          </Reveal>
        </div>
      );
    case "treatment-packages":
      return (
        <Reveal className="mb-16 flex gap-3 rounded-3xl border border-gold/40 bg-sand/40 p-6 text-sm leading-relaxed text-mocha sm:p-8">
          <Info className="mt-0.5 h-5 w-5 shrink-0" />
          <p>
            <strong>Series policy:</strong> treatment series must be paid in full at purchase. Cancelling or rescheduling a series appointment with less than 24 hours' notice results in the loss of that session. Savings shown are calculated against booking the same number of single sessions.
          </p>
        </Reveal>
      );
    case "lash-lifts-tints":
      return (
        <div className="mb-16 grid items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <h2 className="display text-4xl sm:text-5xl">What is a Korean Lash Lift?</h2>
            <p className="mt-5 text-lg leading-relaxed text-espresso/70">
              Unlike a traditional perm that curls from the tips, a Korean Lash Lift focuses on lifting your natural lashes from the root. The result is a customized, defined lift that makes lashes look longer and eyes look brighter, with no extensions to maintain and no daily curler.
            </p>
            <p className="mt-4 text-espresso/70">Add a lash tint for a mascara-like finish.</p>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px]"><Image src="/images/korean-lash-lift-result-2.jpg" alt="Korean lash lift close-up" fill sizes="25vw" className="object-cover" /></div>
            <div className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-sand">
              <video src="/videos/korean-lash-lift.mp4" poster="/videos/korean-lash-lift-poster.jpg" autoPlay muted loop playsInline aria-label="Korean lash lift result video" className="absolute inset-0 h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      );
    case "eyelash-extensions":
      return (
        <div className="mb-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Classic", "One extension per natural lash for a refined, mascara-like look."],
            ["Hybrid", "A blend of classic and volume for soft texture and fullness."],
            ["Volume", "Handmade fans for a fuller, fluffier, more dramatic look."],
            ["Wet Look", "Spiky, glossy definition, like you just stepped out of the water."],
          ].map(([t, d], i) => (
            <Reveal key={t} delay={i * 0.06} className="card p-7">
              <p className="font-serif text-4xl italic text-mocha">{t}</p>
              <p className="mt-3 text-sm leading-relaxed text-espresso/65">{d}</p>
            </Reveal>
          ))}
        </div>
      );
    case "waxing":
      return (
        <Reveal className="mb-16 grid gap-4 sm:grid-cols-2">
          <p className="rounded-3xl bg-sand/50 p-6 text-sm leading-relaxed text-mocha"><strong>Brow Clean-Up:</strong> maintenance for established clients returning every 2–3 weeks.</p>
          <p className="rounded-3xl bg-sand/50 p-6 text-sm leading-relaxed text-mocha"><strong>Brazilian Maintenance:</strong> for established clients returning every 4–6 weeks.</p>
        </Reveal>
      );
    case "add-ons":
      return (
        <Reveal className="mb-16 flex gap-3 rounded-3xl bg-sand/50 p-6 text-sm text-mocha">
          <Info className="mt-0.5 h-4 w-4 shrink-0" /> Not every enhancement pairs with every treatment. Add it when you book and Cassandra will confirm compatibility before your appointment.
        </Reveal>
      );
    case "epilfree":
      return (
        <Reveal className="mb-16 grid gap-6 md:grid-cols-3">
          {[
            ["Non-laser", "A professional topical treatment applied after waxing. No laser or light device involved."],
            ["Series-based", "Designed to help reduce the appearance of unwanted hair gradually, across multiple sessions."],
            ["Results vary", "Treatment frequency, results and suitability vary by person. Ask Cassandra whether it's right for you."],
          ].map(([t, d]) => (
            <div key={t} className="card p-7"><p className="font-serif text-3xl">{t}</p><p className="mt-3 text-sm leading-relaxed text-espresso/65">{d}</p></div>
          ))}
        </Reveal>
      );
  }
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCategory(slug);
  if (!c) notFound();
  const list = servicesIn(c.slug);
  const groups = groupBy(list);
  const others = categories.filter((x) => x.slug !== c.slug);
  const advanced = c.slug === "advanced-skin-treatments" || c.slug === "treatment-packages";

  return (
    <>
      <PageHero eyebrow={c.eyebrow} title={c.headline} intro={c.intro} image={c.image} crumbs={[{ name: "Services", href: "/services" }, { name: c.name, href: `/services/${c.slug}` }]}>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Appointment <ArrowUpRight className="h-4 w-4" /></a>
        {advanced && <Link href="/new-clients" className="btn-outline">Not sure? Start with a consultation</Link>}
      </PageHero>

      <section className="container-site py-20 sm:py-28">
        <Intro slug={c.slug} />
        {groups.map(([group, items]) => (
          <div key={group || "all"} className="mb-20 last:mb-0">
            {group && (
              <Reveal className="mb-10 flex items-end justify-between gap-6 border-b border-sand pb-5">
                <h2 className="display text-4xl sm:text-5xl">{group}</h2>
                <p className="text-sm text-espresso/50">{items.length} options</p>
              </Reveal>
            )}
            <div className={`grid gap-6 sm:grid-cols-2 ${c.slug === "treatment-packages" ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              {items.map((s, i) => (
                <Reveal key={s.id} delay={(i % 3) * 0.06}>
                  {s.pkg ? <PackageCard s={s} /> : <ServiceCard s={s} compact={!s.image} />}
                </Reveal>
              ))}
            </div>
          </div>
        ))}
        {advanced && <div className="mt-12"><Disclaimer /></div>}
        {c.slug === "facials" && (
          <Reveal className="mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl border border-sand p-8 sm:flex-row sm:items-center">
            <div>
              <p className="eyebrow">Enhancements</p>
              <p className="mt-2 font-serif text-3xl">Make your facial even more indulgent.</p>
            </div>
            <Link href="/services/add-ons" className="btn-outline shrink-0">View Add-Ons <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        )}
      </section>

      <section className="border-t border-sand bg-sand/30 py-20">
        <div className="container-site">
          <SectionHeading eyebrow="Keep exploring" title="More from Meliora." />
          <div className="mt-10 flex flex-wrap gap-3">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="rounded-full border border-espresso/15 bg-ivory px-5 py-3 font-serif text-xl transition hover:border-gold hover:text-mocha">
                {o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
