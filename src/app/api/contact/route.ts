import { NextResponse } from "next/server";

export const runtime = "nodejs";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // champ piège (honeypot) : doit rester vide
}

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.replace(/\r/g, "").trim().slice(0, max) : "";

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Les robots remplissent le champ caché : on répond « OK » sans rien envoyer.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  // Pas de saut de ligne dans l'objet : évite l'injection d'en-têtes d'email
  const subject = clean(body.subject, 160).replace(/\n/g, " ");
  const message = clean(body.message, 5000);

  if (!name || !EMAIL_PATTERN.test(email) || !subject || message.length < 10) {
    return NextResponse.json({ error: "Certains champs sont invalides." }, { status: 422 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  if (!apiKey || !to) {
    return NextResponse.json(
      { error: "L'envoi de messages n'est pas encore disponible. Merci de réessayer plus tard." },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: `Nom : ${name}\nEmail : ${email}\nObjet : ${subject}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return NextResponse.json(
        { error: "Le message n'a pas pu être envoyé. Merci de réessayer." },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error("Contact route error", error);
    return NextResponse.json(
      { error: "Le message n'a pas pu être envoyé. Merci de réessayer." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
