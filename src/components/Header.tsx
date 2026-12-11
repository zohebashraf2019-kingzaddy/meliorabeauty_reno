"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, Menu, Phone, X, ArrowUpRight } from "lucide-react";
import Logo from "./Logo";
import { categories } from "@/data/services";
import { site } from "@/data/site";

const links = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services", dropdown: true },
  { href: "/results", label: "Results" },
  { href: "/shop", label: "Shop" },
  { href: "/gift-cards", label: "Gift Cards" },
  { href: "/new-clients", label: "New Clients" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false);
    setDd(false);
  }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(false), setDd(false));
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const active = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-espresso focus:px-5 focus:py-3 focus:text-ivory">
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-ivory/85 py-3 shadow-[0_1px_0_rgba(165,139,102,.25)] backdrop-blur-xl" : "py-5 sm:py-7"
        }`}
      >
        <div className="container-site flex items-center justify-between gap-6">
          <Logo />
          <nav aria-label="Main" className="hidden items-center gap-7 xl:flex">
            {links.map((l) =>
              l.dropdown ? (
                <div key={l.href} className="relative" onMouseEnter={() => setDd(true)} onMouseLeave={() => setDd(false)}>
                  <button
                    type="button"
                    aria-expanded={dd}
                    aria-haspopup="true"
                    onClick={() => setDd((v) => !v)}
                    className={`flex items-center gap-1 text-[13px] font-medium tracking-wide transition hover:text-gold ${active(l.href) ? "text-gold" : ""}`}
                  >
                    {l.label} <ChevronDown className={`h-3.5 w-3.5 transition ${dd ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                  <div className={`absolute left-1/2 top-full w-[560px] -translate-x-1/2 pt-5 transition duration-300 ${dd ? "visible opacity-100" : "invisible -translate-y-1 opacity-0"}`}>
                    <div className="grid grid-cols-2 gap-1 rounded-3xl border border-sand bg-ivory p-4 shadow-2xl shadow-mocha/10">
                      {categories.map((c) => (
                        <Link key={c.slug} href={`/services/${c.slug}`} className="group rounded-2xl px-4 py-3 transition hover:bg-sand/50">
                          <span className="block font-serif text-xl leading-tight">{c.name}</span>
                          <span className="text-[11px] uppercase tracking-[0.16em] text-espresso/50 group-hover:text-gold">{c.eyebrow}</span>
                        </Link>
                      ))}
                      <Link href="/services" className="col-span-2 mt-1 rounded-2xl bg-espresso px-4 py-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ivory hover:bg-mocha">
                        View the full service menu
                      </Link>
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={l.href} href={l.href} className={`link-underline text-[13px] font-medium tracking-wide transition hover:text-gold ${active(l.href) ? "text-gold" : ""}`}>
                  {l.label}
                </Link>
              )
            )}
          </nav>
          <div className="flex items-center gap-3">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary hidden !px-6 !py-3 sm:inline-flex">
              Book Now <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-espresso/15 xl:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[60] bg-espresso text-ivory transition-all duration-500 xl:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <div className="container-site flex h-full flex-col overflow-y-auto pb-10 pt-6">
          <div className="flex items-center justify-between">
            <Logo light />
            <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20">
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-10 flex flex-col">
            <Link href="/" className="border-b border-ivory/10 py-3 font-serif text-3xl">Home</Link>
            {links.map((l) =>
              l.dropdown ? (
                <div key={l.href} className="border-b border-ivory/10 py-3">
                  <button type="button" onClick={() => setDd((v) => !v)} aria-expanded={dd} className="flex w-full items-center justify-between font-serif text-3xl">
                    Services <ChevronDown className={`h-5 w-5 transition ${dd ? "rotate-180" : ""}`} />
                  </button>
                  <div className={`grid overflow-hidden transition-all duration-500 ${dd ? "mt-3 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                    <div className="min-h-0">
                      <Link href="/services" className="block py-2 text-sm uppercase tracking-[0.18em] text-gold">Full Service Menu</Link>
                      {categories.map((c) => (
                        <Link key={c.slug} href={`/services/${c.slug}`} className="block py-2 text-ivory/80">{c.name}</Link>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link key={l.href} href={l.href} className="border-b border-ivory/10 py-3 font-serif text-3xl">{l.label}</Link>
              )
            )}
            <Link href="/policies" className="border-b border-ivory/10 py-3 font-serif text-3xl">Policies & FAQ</Link>
          </nav>
          <div className="mt-auto flex flex-col gap-3 pt-10">
            <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-gold">Book Appointment <ArrowUpRight className="h-4 w-4" /></a>
            <a href={site.phoneHref} className="btn-light"><Phone className="h-4 w-4" /> {site.phone}</a>
          </div>
        </div>
      </div>

      {/* Fixed mobile booking bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex gap-2 border-t border-sand bg-ivory/95 p-3 backdrop-blur-xl sm:hidden">
        <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-espresso/20">
          <Phone className="h-4 w-4" />
        </a>
        <a href={site.booking} target="_blank" rel="noopener noreferrer" className="btn-primary flex-1">
          Book Now <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </>
  );
}
