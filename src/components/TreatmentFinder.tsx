"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, Droplets, Layers, Sparkle, Clock3, Palette, Flower2, Eye, Wand2, Feather } from "lucide-react";
import { formatDuration, formatPrice, getService } from "@/data/services";

const goals = [
  { key: "hydration", label: "Hydration & radiance", icon: Droplets, ids: ["signature-custom-facial", "dermaplane-glow-facial", "deluxe-signature-facial", "hydrojelly-mask"] },
  { key: "texture", label: "Uneven skin texture", icon: Layers, ids: ["microdermabrasion-renewal-facial", "procell-face", "biorepeel-face", "procell-3-face"] },
  { key: "acne", label: "Acne-prone skin", icon: Sparkle, ids: ["clarifying-acne-facial", "teen-facial", "biorepeel-face"] },
  { key: "aging", label: "Fine lines & healthy aging", icon: Clock3, ids: ["procell-face", "procell-deluxe", "procell-6-face", "deluxe-signature-facial"] },
  { key: "pigment", label: "Uneven pigmentation", icon: Palette, ids: ["biorepeel-face", "biorepeel-4-face", "procell-face", "microdermabrasion-renewal-facial"] },
  { key: "relax", label: "Relaxation & self-care", icon: Flower2, ids: ["deluxe-signature-facial", "signature-custom-facial", "luxury-hand-hydration"] },
  { key: "lift", label: "Natural lash enhancement", icon: Eye, ids: ["korean-lash-lift", "lash-tint", "brow-tint"] },
  { key: "ext", label: "Eyelash extensions", icon: Wand2, ids: ["lash-extension-full-set", "lash-fill-2-week", "lash-fill-3-week"] },
  { key: "wax", label: "Waxing", icon: Feather, ids: ["brow-wax-shaping", "brazilian-wax", "full-face-wax", "epilfree-bikini-with-wax"] },
];

export default function TreatmentFinder() {
  const [sel, setSel] = useState(goals[0].key);
  const g = goals.find((x) => x.key === sel)!;
  const recs = g.ids.map(getService).filter(Boolean);
  const advanced = ["texture", "aging", "pigment"].includes(sel);

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-5">
        <p className="mb-4 text-sm text-ivory/60">What would you love to focus on?</p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1" role="radiogroup" aria-label="Your treatment goal">
          {goals.map(({ key, label, icon: Icon }) => (
            <button key={key} type="button" role="radio" aria-checked={sel === key} onClick={() => setSel(key)}
              className={`flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left text-sm transition ${sel === key ? "border-gold bg-ivory text-espresso" : "border-ivory/15 text-ivory/80 hover:border-ivory/40"}`}>
              <Icon className={`h-4 w-4 ${sel === key ? "text-gold" : "text-nude"}`} aria-hidden /> {label}
              {sel === key && <ArrowRight className="ml-auto h-4 w-4 text-gold" aria-hidden />}
            </button>
          ))}
        </div>
      </div>
      <div className="lg:col-span-7" aria-live="polite">
        <p className="eyebrow mb-4 !text-nude">Suggested for {g.label.toLowerCase()}</p>
        <ul className="space-y-3">
          {recs.map((s) => s && (
            <li key={s.id} className="flex flex-col gap-4 rounded-3xl bg-ivory/[0.06] p-5 ring-1 ring-ivory/10 sm:flex-row sm:items-center">
              <div className="flex-1">
                <p className="font-serif text-2xl text-ivory">{s.name}</p>
                <p className="mt-1 text-sm text-ivory/55">{formatPrice(s.price)}{s.duration ? ` · ${formatDuration(s.duration)}` : s.pkg ? ` · ${s.pkg.sessions} sessions` : ""}</p>
              </div>
              <div className="flex gap-2">
                <Link href={`/services/${s.category}#${s.id}`} className="btn-light !px-5 !py-3 !text-[11px]">Learn More</Link>
                <a href={s.bookingUrl} target="_blank" rel="noopener noreferrer" aria-label={`Book ${s.name}`} className="btn-gold !px-5 !py-3 !text-[11px]">Book <ArrowUpRight className="h-3.5 w-3.5" /></a>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm leading-relaxed text-ivory/55">
          {advanced
            ? "Advanced treatments are best chosen together. If you're new or unsure, start with the First-Time Client Signature Facial and consultation."
            : "This guide is here to help you explore, not to diagnose. Cassandra will always tailor your treatment at your appointment."}
        </p>
      </div>
    </div>
  );
}
