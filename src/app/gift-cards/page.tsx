import { ArrowUpRight, Check, Gift, Mail, MessageSquare, CalendarClock, Users, User, RefreshCcw, Wallet } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { site } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Digital Spa Gift Cards in Reno",
  description: "Give the gift of beauty and self-care. Meliora Beauty digital gift cards from $25, delivered instantly by text or email.",
  path: "/gift-cards",
});

const amounts = ["$25", "$50", "$100", "$150", "Custom"];
const features = [
  { icon: User, t: "Individual gift cards", d: "Send to one lucky recipient." },
  { icon: Users, t: "Group gift cards", d: "Pool money from friends or family." },
  { icon: Mail, t: "Email delivery", d: "Arrives beautifully in their inbox." },
  { icon: MessageSquare, t: "Text delivery", d: "Sent straight to their phone." },
  { icon: CalendarClock, t: "Scheduled delivery", d: "Pick the perfect day it arrives." },
  { icon: Gift, t: "Treat yourself", d: "Purchase a card for your own visits." },
  { icon: RefreshCcw, t: "Reload a card", d: "Top up an existing gift card." },
  { icon: Wallet, t: "Check your balance", d: "See what's left in seconds." },
];

export default function GiftCards() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-sand via-ivory to-nude/40 pb-24 pt-32 sm:pt-40">
        <div className="container-site grid items-center gap-16 lg:grid-cols-2">
          <div>
            <Breadcrumbs items={[{ name: "Gift Cards", href: "/gift-cards" }]} />
            <p className="eyebrow mt-8">Digital Gift Cards</p>
            <h1 className="display mt-6 text-6xl sm:text-7xl">Give the Gift of Beauty &amp; Self-Care.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-espresso/70">Celebrate someone special with a Meliora Beauty digital gift card. Perfect for birthdays, holidays, anniversaries, or simply reminding someone they deserve a little time for themselves.</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {amounts.map((a) => <span key={a} className="rounded-full border border-gold/50 bg-ivory px-5 py-2.5 font-serif text-xl">{a}</span>)}
            </div>
            <a href={site.giftCards} target="_blank" rel="noopener noreferrer" className="btn-primary mt-10">Purchase Gift Card <ArrowUpRight className="h-4 w-4" /></a>
            <p className="mt-4 text-xs text-espresso/50">Secure checkout and delivery are handled by Square.</p>
          </div>
          <Reveal y={40} className="relative mx-auto w-full max-w-md">
            <div className="animate-float relative aspect-[1.6/1] rotate-[-6deg] overflow-hidden rounded-[28px] bg-gradient-to-br from-espresso via-mocha to-espresso p-8 text-ivory shadow-[0_40px_80px_-20px_rgba(41,37,34,.55)]">
              <div className="absolute right-12 top-0 h-full w-8 bg-gradient-to-b from-gold via-[#d9c39f] to-gold opacity-90" />
              <div className="relative flex h-full flex-col justify-between">
                <div><p className="font-serif text-3xl tracking-[0.2em]">MELIORA</p><p className="text-[9px] uppercase tracking-[0.45em] text-nude">Beauty · Reno</p></div>
                <div className="flex items-end justify-between"><p className="font-serif text-lg italic text-nude">The Pursuit of Better.</p><p className="font-serif text-4xl">$100</p></div>
              </div>
            </div>
            <div className="absolute -bottom-8 left-10 -z-10 aspect-[1.6/1] w-[85%] rotate-[4deg] rounded-[28px] bg-gradient-to-br from-sand to-nude shadow-xl" />
          </Reveal>
        </div>
      </section>
      <section className="container-site py-20 sm:py-28">
        <Reveal><h2 className="display text-4xl sm:text-5xl">Everything Square gift cards can do</h2></Reveal>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, t, d }, i) => (
            <Reveal key={t} delay={(i % 4) * 0.05} className="card p-7">
              <Icon className="h-6 w-6 text-gold" />
              <p className="mt-6 font-serif text-2xl">{t}</p>
              <p className="mt-2 text-sm text-espresso/60">{d}</p>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 rounded-[28px] bg-sand/50 p-8 sm:p-10">
          <p className="font-serif text-3xl">Gift ideas</p>
          <ul className="mt-5 grid gap-3 text-espresso/70 sm:grid-cols-2">
            {["$125 covers a Korean Lash Lift", "$135 covers a First-Time Client Signature Facial", "$158 covers a Deluxe Signature Facial", "$25–$50 is perfect for brow and facial waxing"].map((x) => (
              <li key={x} className="flex gap-2"><Check className="mt-0.5 h-4 w-4 text-gold" />{x}</li>
            ))}
          </ul>
          <a href={site.giftCards} target="_blank" rel="noopener noreferrer" className="btn-primary mt-8">Send a Gift Card <ArrowUpRight className="h-4 w-4" /></a>
        </Reveal>
      </section>
      <CTASection />
    </>
  );
}
