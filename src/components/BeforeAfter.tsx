"use client";
import Image from "next/image";
import { useState } from "react";

export default function BeforeAfter({ before, after, label }: { before: string; after: string; label: string }) {
  const [pos, setPos] = useState(50);
  return (
    <figure className="overflow-hidden rounded-[24px] border border-sand bg-white">
      <div className="relative aspect-[4/5] select-none">
        <Image src={after} alt={`After: ${label}`} fill className="object-cover" sizes="(min-width:1024px) 40vw, 92vw" />
        <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          <Image src={before} alt={`Before: ${label}`} fill className="object-cover" sizes="(min-width:1024px) 40vw, 92vw" />
        </div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 bg-ivory" style={{ left: `${pos}%` }} />
        <span className="absolute left-3 top-3 rounded-full bg-espresso/60 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">Before</span>
        <span className="absolute right-3 top-3 rounded-full bg-espresso/60 px-3 py-1 text-[10px] uppercase tracking-[0.16em] text-ivory">After</span>
        <input type="range" min={0} max={100} value={pos} onChange={(e) => setPos(Number(e.target.value))} aria-label={`Compare before and after: ${label}`} className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" />
      </div>
      <figcaption className="px-5 py-4 text-sm text-espresso/70">{label}</figcaption>
    </figure>
  );
}
