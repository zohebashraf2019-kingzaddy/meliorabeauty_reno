"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight, Play } from "lucide-react";
import type { GalleryItem } from "@/data/gallery";

export default function Gallery({ items, filters = true }: { items: GalleryItem[]; filters?: boolean }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [idx, setIdx] = useState<number | null>(null);
  const list = cat === "All" ? items : items.filter((i) => i.category === cat);

  useEffect(() => {
    if (idx === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIdx(null);
      if (e.key === "ArrowRight") setIdx((i) => (i === null ? i : (i + 1) % list.length));
      if (e.key === "ArrowLeft") setIdx((i) => (i === null ? i : (i - 1 + list.length) % list.length));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [idx, list.length]);

  const cur = idx !== null ? list[idx] : null;

  return (
    <div>
      {filters && (
        <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter gallery">
          {cats.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${cat === c ? "bg-espresso text-ivory" : "bg-sand/50 text-espresso/70 hover:bg-sand"}`}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {list.map((it, i) => (
          <figure key={it.id} className="group relative break-inside-avoid overflow-hidden rounded-[24px] bg-sand">
            <button type="button" onClick={() => setIdx(i)} className="relative block w-full text-left" aria-label={`Open: ${it.caption}`}>
              <div className={`relative w-full ${it.tall ? "aspect-[3/4]" : "aspect-[4/5]"}`}>
                {it.type === "image" ? (
                  <Image src={it.src} alt={it.alt} fill sizes="(min-width:1024px) 31vw, (min-width:640px) 47vw, 92vw" className="object-cover transition duration-[1.2s] group-hover:scale-105" />
                ) : (
                  <>
                    <video src={it.src} poster={it.poster} muted loop playsInline autoPlay preload="none" aria-label={it.alt} className="absolute inset-0 h-full w-full object-cover" />
                    <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ivory/85 text-espresso"><Play className="h-4 w-4" /></span>
                  </>
                )}
              </div>
              <span className="absolute left-4 top-4 rounded-full bg-espresso/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur">{it.source}</span>
            </button>
            <figcaption className="px-5 py-4 text-sm text-espresso/75">{it.caption}</figcaption>
          </figure>
        ))}
      </div>

      {cur && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/95 p-4" role="dialog" aria-modal="true" aria-label={cur.caption} onClick={() => setIdx(null)}>
          <button type="button" aria-label="Close" className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full border border-ivory/30 text-ivory" onClick={() => setIdx(null)}><X className="h-5 w-5" /></button>
          <button type="button" aria-label="Previous" className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory sm:left-8" onClick={(e) => { e.stopPropagation(); setIdx((idx! - 1 + list.length) % list.length); }}><ChevronLeft className="h-5 w-5" /></button>
          <button type="button" aria-label="Next" className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory sm:right-8" onClick={(e) => { e.stopPropagation(); setIdx((idx! + 1) % list.length); }}><ChevronRight className="h-5 w-5" /></button>
          <figure className="flex max-h-full flex-col items-center" onClick={(e) => e.stopPropagation()}>
            {cur.type === "image" ? (
              <div className="relative h-[78vh] w-[86vw] max-w-3xl">
                <Image src={cur.src} alt={cur.alt} fill sizes="90vw" className="object-contain" />
              </div>
            ) : (
              <video src={cur.src} poster={cur.poster} controls autoPlay muted loop playsInline className="max-h-[78vh] max-w-[86vw] rounded-xl" />
            )}
            <figcaption className="mt-4 max-w-xl text-center text-sm text-ivory/80">{cur.caption} <span className="text-nude">· {cur.source}</span></figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
