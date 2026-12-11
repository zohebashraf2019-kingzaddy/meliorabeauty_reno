"use client";
import { useState } from "react";
import { CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { categories } from "@/data/services";
import { site } from "@/data/site";

type State = "idle" | "sending" | "ok" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [msg, setMsg] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error || "Something went wrong.");
      setState("ok");
      form.reset();
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  if (state === "ok") {
    return (
      <div className="card flex flex-col items-start gap-4 p-10" role="status">
        <CheckCircle2 className="h-10 w-10 text-gold" />
        <p className="font-serif text-4xl">Thank you, beautiful.</p>
        <p className="text-espresso/65">Your message is on its way. Cassandra will get back to you as soon as she's out of the treatment room.</p>
        <button type="button" onClick={() => setState("idle")} className="btn-outline mt-2">Send another message</button>
      </div>
    );
  }

  const field = "w-full rounded-2xl border border-sand bg-white px-5 py-4 text-[15px] outline-none transition placeholder:text-espresso/35 focus:border-gold";
  return (
    <form onSubmit={onSubmit} className="card space-y-5 p-6 sm:p-10" noValidate={false}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">Full name *</span><input name="name" required autoComplete="name" className={field} /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">Email *</span><input name="email" type="email" required autoComplete="email" className={field} /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">Phone</span><input name="phone" type="tel" autoComplete="tel" className={field} /></label>
        <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">Service of interest</span>
          <select name="service" className={field} defaultValue="">
            <option value="">Select a category</option>
            {categories.map((c) => <option key={c.slug} value={c.name}>{c.name}</option>)}
            <option value="Gift cards">Gift cards</option>
            <option value="Skincare products">Skincare products</option>
            <option value="Other">Other</option>
          </select>
        </label>
      </div>
      <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em]">Message *</span><textarea name="message" required rows={5} maxLength={2000} className={field} /></label>
      <p className="text-xs text-espresso/55">Please don&apos;t include medical history or sensitive health information here. Cassandra will cover that privately at your consultation.</p>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <label className="flex items-start gap-3 text-sm text-espresso/70">
        <input type="checkbox" name="consent" value="yes" required className="mt-1 h-4 w-4 accent-[#62483D]" />
        I agree to be contacted by Meliora Beauty about my inquiry.
      </label>
      {state === "error" && (
        <p className="flex gap-2 rounded-2xl bg-red-50 p-4 text-sm text-red-800" role="alert">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{msg} You can also call <a className="underline" href={site.phoneHref}>{site.phone}</a> or message <a className="underline" href={site.instagram} target="_blank" rel="noopener noreferrer">{site.instagramHandle}</a>.</span>
        </p>
      )}
      <button type="submit" disabled={state === "sending"} className="btn-primary w-full disabled:opacity-60 sm:w-auto">
        {state === "sending" ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending…</> : "Send Message"}
      </button>
    </form>
  );
}
