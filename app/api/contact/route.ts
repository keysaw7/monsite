import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const TO = process.env.CONTACT_TO || "contact@proximadeus.com";
const FROM = process.env.CONTACT_FROM || "Proximadeus <site@proximadeus.com>";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ALLOWED_TOPICS = new Set([
  "Devis & factures",
  "Relances clients",
  "Prospection",
  "CRM & suivi clients",
  "Emails & messages",
  "Reporting",
  "Autre",
]);

// Limite simple par IP (au mieux, par instance) : 5 envois / 10 min.
const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // champ piège rempli = robot : on répond « ok » sans rien envoyer
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 4000);
  const topics = Array.isArray(body.topics)
    ? body.topics.filter((t): t is string => typeof t === "string" && ALLOWED_TOPICS.has(t))
    : [];

  if (!name) return NextResponse.json({ error: "Indiquez votre nom." }, { status: 400 });
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Cette adresse email ne semble pas valide." }, { status: 400 });
  if (!message && topics.length === 0)
    return NextResponse.json(
      { error: "Choisissez au moins un sujet ou décrivez votre besoin en quelques mots." },
      { status: 400 },
    );

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (rateLimited(ip))
    return NextResponse.json(
      { error: "Trop de demandes en peu de temps. Réessayez dans quelques minutes." },
      { status: 429 },
    );

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("[contact] RESEND_API_KEY manquante");
    return NextResponse.json(
      { error: "L'envoi n'est pas encore configuré. Écrivez-nous à contact@proximadeus.com." },
      { status: 500 },
    );
  }

  const rows: [string, string][] = [
    ["Nom", name],
    ["Email", email],
    ["Entreprise", company || "—"],
    ["Téléphone", phone || "—"],
    ["Sujets", topics.length ? topics.join(", ") : "—"],
  ];

  const html = `
  <div style="font-family:-apple-system,Segoe UI,Roboto,sans-serif;max-width:560px;color:#15140f">
    <div style="height:5px;background:linear-gradient(90deg,#a386e2 0 25%,#237d52 25% 50%,#ffd866 50% 75%,#ffadad 75%);border-radius:3px"></div>
    <h2 style="margin:20px 0 4px;font-size:20px">Nouvelle demande depuis proximadeus.com</h2>
    <p style="margin:0 0 18px;color:#6c675d;font-size:14px">Répondez directement à cet email pour contacter ${esc(name)}.</p>
    <table style="border-collapse:collapse;width:100%;font-size:15px">
      ${rows
        .map(
          ([k, v]) =>
            `<tr><td style="padding:8px 12px 8px 0;color:#6c675d;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:8px 0">${esc(v)}</td></tr>`,
        )
        .join("")}
    </table>
    ${
      message
        ? `<div style="margin-top:16px;padding:16px;background:#f4f0e7;border-radius:12px;font-size:15px;line-height:1.5;white-space:pre-wrap">${esc(message)}</div>`
        : ""
    }
  </div>`;

  const text = [...rows.map(([k, v]) => `${k} : ${v}`), "", message].join("\n");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from: FROM,
    to: [TO],
    replyTo: email,
    subject: `Nouvelle demande · ${name}${company ? ` (${company})` : ""}`,
    html,
    text,
  });

  if (error) {
    console.error("[contact] Resend :", error);
    return NextResponse.json(
      { error: "L'envoi a échoué. Réessayez ou écrivez-nous à contact@proximadeus.com." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
