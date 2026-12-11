import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Gift, MapPin, ShoppingBag, Phone } from "lucide-react";
import Instagram from "@/components/InstagramIcon";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import TreatmentFinder from "@/components/TreatmentFinder";
import Gallery from "@/components/Gallery";
import CTASection from "@/components/CTASection";
import { categories, getService, formatPrice, formatDuration } from "@/data/services";
import { gallery } from "@/data/gallery";
import { site, promotion, hoursLabel } from "@/data/site";

const strip = ["Licensed Advanced Esthetician", "Personalized Skin Treatments", "Professional GlyMed Plus Skincare", "Luxury Client Experience", "Reno, Nevada"];

export default function Home() {
  const first = getService("first-time-signature-facial")!;
  const lift = getService("korean-lash-lift")!;

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="relative overflow-hidden bg-gradient-to-b from-sand/60 via-ivory to-ivory pt-28 sm:pt-32">
        <div className="pointer-events-none absolute -left-32 top-24 h-[460px] w-[460px] rounded-full bg-nude/25 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-0 h-[620px] w-[620px] rounded-full bg-sand blur-3xl" />
        <div className="container-site relative grid items-center gap-14 pb-20 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-12 lg:pb-16">
          <div className="lg:col-span-7">
            <Reveal><p className="eyebrow">Reno, Nevada &nbsp;|&nbsp; Luxury Esthetics</p></Reveal>
            <Reveal delay={0.1}>
              <h1 className="display mt-6 text-[4rem] sm:text-[6rem] lg:text-[7.5rem] xl:text-[8.75rem]">
                The Pursuit <span className="block italic text-mocha">of Better.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 font-serif text-2xl text-espresso/85 sm:text-3xl">Healthy-Looking Skin. Timeless Beauty. Unmatched Care.</p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-espresso/65 sm:text-lg">
                Discover a personalized approach to skincare and beauty at Meliora Beauty. From restorative luxury facials to advanced skin treatments and effortlessly beautiful lashes, every experience is thoughtfully designed around you.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-3">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Your Experience <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/services" className="btn-outline">Explore Treatments</Link>
            </Reveal>
          </div>

          <div className="relative mx-auto w-full max-w-[460px] lg:col-span-5">
            <Reveal y={40} className="relative aspect-[3/4.4] overflow-hidden rounded-t-full border-[10px] border-ivory bg-sand shadow-[0_40px_80px_-30px_rgba(98,72,61,.45)]">
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src="/videos/facial-treatment.mp4"
                poster="/videos/facial-treatment-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                aria-label="Cassandra performing a custom facial at Meliora Beauty"
              />
            </Reveal>
            <Reveal delay={0.4} className="absolute -left-6 bottom-16 hidden w-36 sm:block lg:-left-16">
              <div className="animate-float relative aspect-square overflow-hidden rounded-full border-[6px] border-ivory shadow-xl">
                <Image src="/images/cassandra-marquez.jpg" alt="Cassandra Marquez, founder of Meliora Beauty" fill sizes="144px" className="object-cover object-top" />
              </div>
            </Reveal>
            <Reveal delay={0.55} className="absolute -right-2 top-20 sm:-right-10">
              <Link href="/services/lash-lifts-tints" className="block rounded-2xl border border-sand bg-ivory/95 px-5 py-4 shadow-xl backdrop-blur transition hover:-translate-y-0.5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">Signature service</p>
                <p className="mt-1 font-serif text-xl">Korean Lash Lift</p>
                <p className="text-xs text-espresso/55">{formatPrice(lift.price)} · {formatDuration(lift.duration)}</p>
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-espresso/40 lg:flex" aria-hidden>
          Scroll
          <span className="flex h-9 w-5 justify-center rounded-full border border-espresso/25 pt-1.5"><span className="animate-scroll-dot h-1.5 w-1 rounded-full bg-gold" /></span>
        </div>
      </section>

      {/* ───────── CREDIBILITY STRIP ───────── */}
      <section aria-label="Why Meliora Beauty" className="overflow-hidden border-y border-sand bg-ivory py-6">
        <div className="animate-marquee flex w-max gap-12">
          {[...strip, ...strip, ...strip, ...strip].map((t, i) => (
            <span key={i} className="flex items-center gap-12 whitespace-nowrap font-serif text-2xl italic text-mocha/80">
              {t} <span className="text-gold not-italic">✦</span>
            </span>
          ))}
        </div>
      </section>

      {/* ───────── PHILOSOPHY ───────── */}
      <section className="container-site py-24 sm:py-36">
        <Reveal className="mx-auto max-w-5xl text-center">
          <p className="eyebrow">Meliora · /mel-ee-OR-ah/</p>
          <p className="display mt-8 text-3xl leading-[1.25] sm:text-5xl sm:leading-[1.2]">
            Latin for <em className="text-mocha">“for the pursuit of better.”</em> A name chosen on purpose, for quality luxury services with real results, and for a provider who never stops learning, refining and caring.
          </p>
          <div className="hairline mx-auto mt-14 max-w-md" />
        </Reveal>
      </section>

      {/* ───────── TREATMENTS ───────── */}
      <section className="container-site pb-24 sm:pb-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Treatments" title="Thoughtfully designed around you." intro="Eight ways to begin, each with a direct booking link to the exact service you want." />
          <Reveal><Link href="/services" className="btn-outline shrink-0">Full Service Menu <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 4) * 0.08}>
              <Link href={`/services/${c.slug}`} className={`group relative flex h-full flex-col justify-end overflow-hidden rounded-[28px] p-6 min-h-[300px] lg:min-h-[400px] ${c.image ? "text-ivory" : "bg-sand/60 text-espresso"}`}>
                {c.image && (
                  <>
                    <Image src={c.image} alt="" fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 92vw" className="object-cover transition duration-[1.4s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/20 to-transparent" />
                  </>
                )}
                {!c.image && <span aria-hidden className="absolute right-5 top-2 font-serif text-[120px] italic leading-none text-ivory">{c.name.charAt(0)}</span>}
                <div className="relative">
                  <p className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${c.image ? "text-nude" : "text-gold"}`}>{c.eyebrow}</p>
                  <h3 className="mt-2 font-serif text-3xl leading-tight">{c.name}</h3>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] opacity-80 transition group-hover:gap-3 group-hover:opacity-100">
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ───────── FOUNDER ───────── */}
      <section className="relative overflow-hidden bg-sand/45 py-24 sm:py-32">
        <div className="container-site grid items-center gap-16 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] max-w-md overflow-hidden rounded-[200px_200px_28px_28px] border-[10px] border-ivory shadow-2xl shadow-mocha/15">
              <Image src="/images/cassandra-marquez.jpg" alt="Cassandra Marquez, founder and licensed advanced esthetician at Meliora Beauty" fill sizes="(min-width:1024px) 34vw, 90vw" className="object-cover object-top" />
            </div>
            <p className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-espresso px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-ivory">Founder · Advanced Esthetician</p>
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Meet the Woman Behind Meliora" title="Hello, beautiful people. I'm Cassandra." />
            <Reveal delay={0.1} className="mt-8 space-y-5 text-lg leading-relaxed text-espresso/70">
              <p>
                Before esthetics, I spent a decade as a pharmacy technician, a career that taught me precision, care and attention to detail. But my true passion was helping people feel their best.
              </p>
              <p>
                After years in day spas, independent beauty spaces and salons, I opened Meliora Beauty around one philosophy: <em className="font-serif text-xl text-mocha">the pursuit of better.</em> Whether you're here for an advanced facial, a lash lift or an upper-lip wax, my goal is for you to leave feeling comfortable, valued and confident in your own skin.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-8 font-serif text-5xl italic text-mocha" style={{ fontFamily: '"Cormorant Garamond", cursive' }}>Cassandra Marquez</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Book with Cassandra <ArrowUpRight className="h-4 w-4" /></a>
                <Link href="/about" className="btn-outline">Read Her Story</Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── KOREAN LASH LIFT ───────── */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="order-2 lg:order-1">
            <SectionHeading eyebrow="Korean Lash Lift" title="Lashes that practically touch the brows." intro="The perfect lift, curl and definition without extensions. A Korean Lash Lift lifts your natural lashes from the root for a customized, wide-awake look that lasts." />
            <Reveal delay={0.1} className="mt-8 flex flex-wrap items-center gap-6">
              <p className="font-serif text-4xl">{formatPrice(lift.price)} <span className="text-base text-espresso/50">· {formatDuration(lift.duration)}</span></p>
            </Reveal>
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
              <a href={lift.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Book a Lash Lift <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/services/lash-lifts-tints" className="btn-outline">Lifts & Tints</Link>
            </Reveal>
          </div>
          <div className="order-1 grid grid-cols-5 gap-4 lg:order-2">
            <Reveal className="col-span-3 relative aspect-[3/4] overflow-hidden rounded-[28px]">
              <Image src="/images/korean-lash-lift-result-1.jpg" alt="Korean lash lift result by Meliora Beauty" fill sizes="(min-width:1024px) 28vw, 56vw" className="object-cover" />
            </Reveal>
            <div className="col-span-2 flex flex-col gap-4 pt-12">
              <Reveal delay={0.1} className="relative aspect-[3/4] overflow-hidden rounded-[24px]">
                <Image src="/images/korean-lash-lift-result-2.jpg" alt="Close-up of a lifted natural lash curl" fill sizes="20vw" className="object-cover" />
              </Reveal>
              <Reveal delay={0.2} className="relative aspect-[3/4] overflow-hidden rounded-[24px] bg-sand">
                <video src="/videos/korean-lash-lift.mp4" poster="/videos/korean-lash-lift-poster.jpg" muted loop autoPlay playsInline preload="none" aria-label="Video of a finished Korean lash lift" className="absolute inset-0 h-full w-full object-cover" />
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── TREATMENT FINDER ───────── */}
      <section className="relative overflow-hidden bg-espresso py-24 text-ivory sm:py-32 grain">
        <div className="pointer-events-none absolute -right-40 top-10 h-[500px] w-[500px] rounded-full bg-mocha/50 blur-3xl" />
        <div className="container-site relative">
          <SectionHeading eyebrow="Treatment Finder" title="Find Your Perfect Treatment." intro="Tell us what you'd love to work on and explore the treatments that fit." light />
          <div className="mt-14"><TreatmentFinder /></div>
        </div>
      </section>

      {/* ───────── ADVANCED + PACKAGES ───────── */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid gap-6 lg:grid-cols-3">
          <Reveal className="relative min-h-[480px] overflow-hidden rounded-[32px] text-ivory lg:col-span-2">
            <Image src="/images/advanced-skin-tool.jpg" alt="Advanced facial treatment at Meliora Beauty" fill sizes="(min-width:1024px) 60vw, 92vw" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/50 to-transparent" />
            <div className="relative flex h-full max-w-lg flex-col justify-end p-8 sm:p-12">
              <p className="eyebrow !text-nude">ProCell · BioRePeel</p>
              <h2 className="display mt-4 text-5xl sm:text-6xl">Renew. Restore. Reveal Your Glow.</h2>
              <p className="mt-5 text-ivory/75">Advanced treatments for the look of texture, tone, fine lines and scarring, planned around a consultation.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/services/advanced-skin-treatments" className="btn bg-ivory text-espresso hover:bg-sand">Advanced Treatments</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col justify-between rounded-[32px] border border-gold/40 bg-sand/50 p-8 sm:p-10">
            <div>
              <p className="eyebrow">Skin Renewal Series</p>
              <h3 className="display mt-4 text-4xl">Invest in your skin journey.</h3>
              <p className="mt-4 text-espresso/65">Treatment series from {formatPrice(750)} with savings of up to {formatPrice(220)} versus single sessions.</p>
            </div>
            <Link href="/services/treatment-packages" className="btn-primary mt-8">View Packages <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>

      {/* ───────── FIRST-TIME CLIENTS ───────── */}
      <section className="bg-sand/40 py-24 sm:py-32">
        <div className="container-site grid items-center gap-14 lg:grid-cols-12">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-[32px] lg:col-span-5">
            <Image src="/images/signature-facial.jpg" alt="Client relaxing during a signature facial" fill sizes="(min-width:1024px) 38vw, 92vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="New to Meliora?" title="Start with the First-Time Client Signature Facial." intro={`${formatPrice(first.price)} · ${formatDuration(first.duration)}. Your visit begins with a 10–15 minute consultation about your skin and goals, then a fully customized facial and personalized home-care recommendations.`} />
            <Reveal delay={0.1} className="mt-10 flex flex-wrap gap-3">
              <a href={first.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Your First Facial <ArrowUpRight className="h-4 w-4" /></a>
              <Link href="/new-clients" className="btn-outline">What to Expect</Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── RESULTS ───────── */}
      <section className="container-site py-24 sm:py-32">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading eyebrow="Results & Behind the Scenes" title="Real clients. Real results." intro="Unretouched photos and videos from the Meliora treatment room." />
          <Reveal><Link href="/results" className="btn-outline shrink-0">Results Gallery <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
        <div className="mt-14"><Gallery items={gallery.slice(0, 6)} filters={false} /></div>
        <p className="mt-4 text-xs text-espresso/50">Individual results may vary depending on skin condition, treatment plan and other individual factors.</p>
      </section>

      {/* ───────── SHOP + GIFT CARDS ───────── */}
      <section className="container-site pb-24 sm:pb-32">
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="flex flex-col justify-between rounded-[32px] bg-espresso p-10 text-ivory sm:p-12">
            <ShoppingBag className="h-8 w-8 text-gold" />
            <div className="mt-16">
              <p className="eyebrow !text-nude">GlyMed Plus Professional Skincare</p>
              <h3 className="display mt-4 text-4xl sm:text-5xl">Beautiful results beyond the treatment room.</h3>
              <p className="mt-4 text-ivory/70">Shop the professional products Cassandra trusts, shipped to your door.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.shop} target="_blank" rel="noopener noreferrer" className="btn-gold">Shop Skincare <ArrowUpRight className="h-4 w-4" /></a>
                <Link href="/shop" className="btn-light">Learn More</Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="relative flex flex-col justify-between overflow-hidden rounded-[32px] bg-gradient-to-br from-sand via-nude/60 to-gold/60 p-10 sm:p-12">
            <div aria-hidden className="absolute right-10 top-0 h-full w-10 bg-ivory/40" />
            <div aria-hidden className="absolute right-0 top-24 h-10 w-full bg-ivory/40" />
            <Gift className="relative h-8 w-8 text-mocha" />
            <div className="relative mt-16">
              <p className="eyebrow !text-mocha">Digital Gift Cards</p>
              <h3 className="display mt-4 text-4xl sm:text-5xl">Give the gift of beauty & self-care.</h3>
              <p className="mt-4 text-espresso/70">$25 to $150 or a custom amount, delivered instantly by text or email.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.giftCards} target="_blank" rel="noopener noreferrer" className="btn-primary">Purchase Gift Card <ArrowUpRight className="h-4 w-4" /></a>
                <Link href="/gift-cards" className="btn-outline">Details</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ───────── SEASONAL ───────── */}
      {promotion.enabled && (
        <section className="container-site pb-24 sm:pb-32">
          <Reveal className="flex flex-col items-start justify-between gap-8 rounded-[32px] border border-gold/40 p-10 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <p className="eyebrow">{promotion.eyebrow}</p>
              <h2 className="display mt-3 text-4xl sm:text-5xl">{promotion.title}</h2>
              <p className="mt-3 max-w-xl text-espresso/65">{promotion.body}</p>
            </div>
            <Link href="/promotions" className="btn-primary shrink-0">See the Holiday Edit <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </section>
      )}

      {/* ───────── REVIEWS + INSTAGRAM ───────── */}
      <section className="bg-sand/40 py-24 sm:py-32">
        <div className="container-site grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="Client Love" title="Beauty Experiences Worth Sharing." intro="Read what clients say about their time at Meliora Beauty on Google, or share your own experience." />
            <Reveal delay={0.15} className="mt-8 flex flex-wrap gap-3">
              <a href={site.googleReviews} target="_blank" rel="noopener noreferrer" className="btn-primary">Read Google Reviews <ArrowUpRight className="h-4 w-4" /></a>
              <a href={site.googleReviews} target="_blank" rel="noopener noreferrer" className="btn-outline">Leave a Review</a>
            </Reveal>
          </div>
          <div>
            <SectionHeading eyebrow={site.instagramHandle} title="A Little More Meliora." intro="Lash results, skincare education, seasonal specials and life behind the treatment room." />
            <Reveal delay={0.1} className="mt-8 grid grid-cols-3 gap-2">
              {["/images/korean-lash-lift-result-2.jpg", "/images/hydrojelly-mask-treatment.jpg", "/images/cassandra-marquez.jpg", "/images/facial-massage.jpg", "/images/korean-lash-lift-result-3.jpg", "/images/advanced-skin-tool.jpg"].map((src) => (
                <a key={src} href={site.instagram} target="_blank" rel="noopener noreferrer" className="group relative aspect-square overflow-hidden rounded-xl" aria-label="View on Instagram">
                  <Image src={src} alt="" fill sizes="(min-width:1024px) 14vw, 30vw" className="object-cover object-top transition duration-700 group-hover:scale-110" />
                  <span className="absolute inset-0 flex items-center justify-center bg-espresso/0 text-ivory opacity-0 transition group-hover:bg-espresso/40 group-hover:opacity-100"><Instagram className="h-6 w-6" /></span>
                </a>
              ))}
            </Reveal>
            <Reveal delay={0.15} className="mt-6">
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-outline"><Instagram className="h-4 w-4" /> Follow Our Journey</a>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────── VISIT ───────── */}
      <section className="container-site py-24 sm:py-32">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Visit the Studio" title="507 Casazza Drive, Suite E." intro={`${site.address.note}. Free on-site lot and street parking.`} />
            <Reveal delay={0.1} className="mt-8">
              <ul className="divide-y divide-sand border-y border-sand text-sm">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between py-3"><span className="font-medium">{h.day}</span><span className={h.open ? "text-espresso/70" : "text-espresso/40"}>{hoursLabel(h.open, h.close)}</span></li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn-primary"><MapPin className="h-4 w-4" /> Get Directions</a>
                <a href={site.phoneHref} className="btn-outline"><Phone className="h-4 w-4" /> Call Now</a>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1} className="relative min-h-[380px] overflow-hidden rounded-[32px] border border-sand lg:col-span-7">
            <iframe title="Map to Meliora Beauty, 507 Casazza Dr Suite E, Reno NV" src={site.mapsEmbed} className="absolute inset-0 h-full w-full grayscale-[60%] sepia-[20%]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>

      <CTASection />
    </>
  );
}
