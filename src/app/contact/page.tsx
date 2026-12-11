import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import Instagram from "@/components/InstagramIcon";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { site, hoursLabel } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const revalidate = 86400;

export const metadata = pageMeta({
  title: "Contact & Directions",
  description: "Visit Meliora Beauty at 507 Casazza Dr, Suite E, Reno, NV 89502. Call (775) 550-4624, get directions, or book online.",
  path: "/contact",
});

export default function Contact() {
  const today = new Date().toISOString().slice(0, 10);
  const closures = site.holidayClosures.filter((c) => c.to >= today);
  return (
    <>
      <PageHero eyebrow="Contact & Location" title="We'd love to see you." intro="Book online, call the studio, or send a note below." crumbs={[{ name: "Contact", href: "/contact" }]}>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary">Book Appointment <ArrowUpRight className="h-4 w-4" /></a>
        <a href={site.phoneHref} className="btn-outline"><Phone className="h-4 w-4" /> Call Now</a>
      </PageHero>
      <section className="container-site grid gap-12 py-20 sm:py-28 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-5">
          <Reveal className="card p-8">
            <p className="eyebrow">Studio</p>
            <p className="mt-4 font-serif text-3xl">{site.legalName}</p>
            <p className="mt-1 text-sm text-espresso/60">Owner: {site.owner}</p>
            <a href={site.directions} target="_blank" rel="noopener noreferrer" className="mt-6 flex gap-3 hover:text-mocha">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-gold" />
              <span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}</span>
            </a>
            <a href={site.phoneHref} className="mt-4 flex gap-3 hover:text-mocha"><Phone className="h-5 w-5 text-gold" /> {site.phone}</a>
            <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="mt-4 flex gap-3 hover:text-mocha"><Instagram className="h-5 w-5 text-gold" /> {site.instagramHandle}</a>
            <div className="mt-8 flex flex-wrap gap-2">
              <a href={site.directions} target="_blank" rel="noopener noreferrer" className="btn-primary !px-5 !py-3 !text-[11px]">Get Directions</a>
              <a href={site.maps} target="_blank" rel="noopener noreferrer" className="btn-outline !px-5 !py-3 !text-[11px]">Google Maps</a>
            </div>
          </Reveal>
          <Reveal delay={0.05} className="card p-8">
            <p className="eyebrow">Hours</p>
            <ul className="mt-4 divide-y divide-sand text-sm">
              {site.hours.map((h) => (
                <li key={h.day} className="flex justify-between py-2.5"><span className="font-medium">{h.day}</span><span className={h.open ? "" : "text-espresso/40"}>{hoursLabel(h.open, h.close)}</span></li>
              ))}
            </ul>
            {closures.length > 0 && (
              <div className="mt-5 rounded-2xl bg-sand/50 p-4 text-sm text-mocha">
                <p className="font-semibold">Holiday closures</p>
                <ul className="mt-1 space-y-1">{closures.map((c) => <li key={c.label}>{c.label}</li>)}</ul>
              </div>
            )}
          </Reveal>
        </div>
        <div className="space-y-8 lg:col-span-7">
          <Reveal><h2 className="display text-4xl sm:text-5xl">Send a message</h2></Reveal>
          <ContactForm />
          <Reveal className="relative h-[360px] overflow-hidden rounded-[28px] border border-sand">
            <iframe title="Map to Meliora Beauty" src={site.mapsEmbed} className="absolute inset-0 h-full w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
