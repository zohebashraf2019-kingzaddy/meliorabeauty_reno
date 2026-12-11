import { NextResponse } from "next/server";

// Sends inquiries via Resend when RESEND_API_KEY and CONTACT_TO_EMAIL are set (see .env.example).
const hits = new Map<string, { n: number; t: number }>();

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const h = hits.get(ip);
  if (h && now - h.t < 10 * 60_000 && h.n >= 5) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  hits.set(ip, h && now - h.t < 10 * 60_000 ? { n: h.n + 1, t: h.t } : { n: 1, t: now });

  let body: Record<string, string>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  if (body.company) return NextResponse.json({ ok: true }); // honeypot

  const name = String(body.name || "").trim().slice(0, 120);
  const email = String(body.email || "").trim().slice(0, 200);
  const phone = String(body.phone || "").trim().slice(0, 40);
  const service = String(body.service || "").trim().slice(0, 80);
  const message = String(body.message || "").trim().slice(0, 2000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    return NextResponse.json({ error: "Please add your name, a valid email and a message." }, { status: 400 });
  }
  if (body.consent !== "yes") {
    return NextResponse.json({ error: "Please confirm we may contact you." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !to) {
    return NextResponse.json({ error: "Online messages aren't switched on yet." }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL || "Meliora Beauty Website <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `New website inquiry from ${name}${service ? ` · ${service}` : ""}`,
      html: `<h2>New inquiry</h2><p><b>Name:</b> ${esc(name)}<br/><b>Email:</b> ${esc(email)}<br/><b>Phone:</b> ${esc(phone || "—")}<br/><b>Service:</b> ${esc(service || "—")}</p><p>${esc(message).replace(/\n/g, "<br/>")}</p>`,
    }),
  });
  if (!res.ok) return NextResponse.json({ error: "We couldn't send your message right now." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
