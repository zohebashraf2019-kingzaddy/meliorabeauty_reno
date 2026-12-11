import Link from "next/link";
import PageHero from "@/components/PageHero";
import FAQ, { type QA } from "@/components/FAQ";
import CTASection from "@/components/CTASection";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Appointment Policies & FAQ",
  description: "Meliora Beauty booking, deposit, cancellation, treatment series, lash fill, waxing maintenance, teen facial, parking and accessibility information.",
  path: "/policies",
});

// NOTE: Confirm final wording with Cassandra before launch. Do not add fees or refund terms that aren't hers.
const items: QA[] = [
  { q: "How do I book my first appointment?", text: "Book online through Square Appointments. New facial clients are encouraged to start with the First-Time Client Signature Facial, which includes a 10–15 minute consultation.", a: <>Book online through Square Appointments. New facial clients are encouraged to start with the <Link className="underline" href="/new-clients">First-Time Client Signature Facial</Link>, which includes a 10–15 minute consultation.</> },
  { q: "Do appointments require a deposit?", text: "Some appointments may require a deposit at booking. Any deposit amount is shown in Square when you book.", a: "Some appointments may require a deposit at booking. Any deposit amount is shown in Square when you book." },
  { q: "What is the cancellation policy?", text: "Please give at least 48 hours' notice to cancel or reschedule. Cancellations with less than 48 hours' notice may forfeit the deposit.", a: "Please give at least 48 hours' notice to cancel or reschedule. Cancellations with less than 48 hours' notice may forfeit the deposit." },
  { q: "How do treatment series (packages) work?", text: "Series must be paid in full at purchase. Cancelling or rescheduling a series appointment with less than 24 hours' notice results in the loss of that session.", a: <>Series must be paid in full at purchase. Cancelling or rescheduling a series appointment with less than 24 hours&apos; notice results in the loss of that session. <Link className="underline" href="/services/treatment-packages">View packages</Link>.</> },
  { q: "What if I'm running late?", text: "Please call the studio as soon as you can. Arriving late may shorten your service so the next client isn't delayed.", a: <>Please call <a className="underline" href={site.phoneHref}>{site.phone}</a> as soon as you can. Arriving late may shorten your service so the next client isn&apos;t delayed.</> },
  { q: "Who can book a lash extension fill?", text: "Standard fills are for established clients only. Mini fills require at least 50% of extensions remaining and are not a substitute for regular maintenance.", a: "Standard 2-week and 3-week fills are for established clients only. Mini fills require at least 50% of extensions remaining and are not a substitute for regular maintenance appointments." },
  { q: "Who can book waxing maintenance services?", text: "Brow clean-ups are for established clients returning every 2–3 weeks. Brazilian maintenance is for established clients returning every 4–6 weeks.", a: "Brow clean-ups are for established clients returning every 2–3 weeks. Brazilian maintenance is for established clients returning every 4–6 weeks." },
  { q: "What are the teen facial requirements?", text: "Teen facials are for ages 13–19. A parent or legal guardian must remain present for the entire appointment for clients under 18.", a: "Teen facials are for ages 13–19. A parent or legal guardian must remain present for the entire appointment for clients under 18." },
  { q: "Can I bring a friend or my children?", text: "To keep the studio calm and private, additional guests and children are not permitted inside the studio.", a: "To keep the studio calm and private, additional guests and children are not permitted inside the studio." },
  { q: "How should I prepare for my treatment?", text: "For BioRePeel, discontinue retinol and exfoliation 7 days before treatment. For lash services, arrive without mascara or eye makeup. Cassandra will share any individual instructions.", a: "For BioRePeel, discontinue retinol and exfoliation 7 days before treatment. For lash services, arrive without mascara or eye makeup. Cassandra will share any individual instructions for advanced treatments." },
  { q: "How do gift cards work?", text: "Digital gift cards are purchased through Square and can be delivered by email or text, scheduled for a later date, reloaded, or checked for balance.", a: <>Digital gift cards are purchased through Square and can be delivered by email or text, scheduled for a later date, reloaded, or checked for balance. <Link className="underline" href="/gift-cards">Learn more</Link>.</> },
  { q: "Where do I park?", text: "Free on-site lot and street parking are available at 507 Casazza Dr, Suite E, near Casazza Drive and Colorado River Boulevard.", a: "Free on-site lot and street parking are available at 507 Casazza Dr, Suite E, near Casazza Drive and Colorado River Boulevard. The studio shares space with an independent nail specialist." },
  { q: "Is the studio wheelchair accessible?", text: "The location does not currently have a wheelchair-accessible entrance, restroom or dedicated accessible parking. Please call before booking to discuss your needs.", a: <>The location does not currently have a wheelchair-accessible entrance, restroom or dedicated accessible parking. Please call <a className="underline" href={site.phoneHref}>{site.phone}</a> before booking so we can discuss your needs.</> },
  { q: "How do I buy skincare products?", text: "Professional GlyMed Plus products are available through Meliora Beauty's official online store.", a: <>Professional GlyMed Plus products are available through <a className="underline" href={site.shop} target="_blank" rel="noopener noreferrer">Meliora Beauty&apos;s official online store</a>. Ask Cassandra for personalized recommendations.</> },
];

export default function Policies() {
  return (
    <>
      <PageHero eyebrow="Policies & FAQ" title="Good to know before you visit." intro="Our policies keep the schedule fair for every client and the studio calm for everyone." crumbs={[{ name: "Policies & FAQ", href: "/policies" }]} />
      <section className="container-site py-20 sm:py-28">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-[28px] bg-espresso p-8 text-ivory"><p className="eyebrow !text-nude">Single appointments</p><p className="mt-3 font-serif text-5xl">48-hour</p><p className="mt-2 text-ivory/70">notice to cancel or reschedule</p></div>
          <div className="rounded-[28px] border border-gold/50 p-8"><p className="eyebrow">Treatment series</p><p className="mt-3 font-serif text-5xl">24-hour</p><p className="mt-2 text-espresso/65">notice, or the session is forfeited</p></div>
        </div>
        <div className="mt-16"><FAQ items={items} /></div>
      </section>
      <CTASection />
    </>
  );
}
