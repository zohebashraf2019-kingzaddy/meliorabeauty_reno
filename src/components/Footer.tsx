import Link from "next/link";
import { MapPin, Phone, ArrowUpRight } from "lucide-react";
import Instagram from "@/components/InstagramIcon";
import { site, hoursLabel } from "@/data/site";
import { categories } from "@/data/services";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso pb-28 pt-24 text-ivory sm:pb-10">
      <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-mocha/40 blur-3xl" />
      <div className="container-site relative">
        <div className="grid gap-14 border-b border-ivory/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-serif text-5xl tracking-[0.18em]">MELIORA</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.5em] text-gold">Beauty · Reno</p>
            <p className="mt-8 font-serif text-3xl italic text-nude">The Pursuit of Better.</p>
            <p className="mt-4 max-w-sm leading-relaxed text-ivory/65">
              Luxury skincare, advanced esthetics and personalized beauty experiences in Reno, Nevada.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-gold">Book Appointment <ArrowUpRight className="h-4 w-4" /></a>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className="btn-light" aria-label="Meliora Beauty on Instagram">
                <Instagram className="h-4 w-4" /> Instagram
              </a>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="eyebrow mb-5">Treatments</p>
              <ul className="space-y-2.5 text-sm text-ivory/70">
                {categories.map((c) => (
                  <li key={c.slug}><Link href={`/services/${c.slug}`} className="hover:text-ivory">{c.name}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Explore</p>
              <ul className="space-y-2.5 text-sm text-ivory/70">
                <li><Link href="/about" className="hover:text-ivory">About Cassandra</Link></li>
                <li><Link href="/new-clients" className="hover:text-ivory">New Clients</Link></li>
                <li><Link href="/results" className="hover:text-ivory">Results Gallery</Link></li>
                <li><a href={site.shop} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Shop GlyMed Plus</a></li>
                <li><a href={site.giftCards} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Purchase Gift Cards</a></li>
                <li><Link href="/policies" className="hover:text-ivory">Appointment Policies</Link></li>
                <li><Link href="/contact" className="hover:text-ivory">Contact</Link></li>
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-5">Visit</p>
              <address className="not-italic text-sm leading-relaxed text-ivory/70">
                <a href={site.directions} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-ivory">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{site.address.street}<br />{site.address.city}, {site.address.region} {site.address.postalCode}</span>
                </a>
                <a href={site.phoneHref} className="mt-3 flex gap-2 hover:text-ivory"><Phone className="mt-0.5 h-4 w-4 text-gold" />{site.phone}</a>
              </address>
              <ul className="mt-6 space-y-1 text-xs text-ivory/60">
                {site.hours.map((h) => (
                  <li key={h.day} className="flex justify-between gap-3"><span>{h.day.slice(0, 3)}</span><span>{hoursLabel(h.open, h.close)}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-8 text-xs text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <div className="flex flex-wrap gap-5">
            <Link href="/privacy" className="hover:text-ivory">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ivory">Terms & Conditions</Link>
            <Link href="/policies" className="hover:text-ivory">Appointment Policies</Link>
          </div>
          <p>
            Website by{" "}
            <a href={site.developer.url} target="_blank" rel="noopener noreferrer" className="text-ivory/65 hover:text-gold">{site.developer.name}</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
