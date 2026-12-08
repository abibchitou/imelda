"use client";

import { useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type Status = "idle" | "sending" | "success" | "error";

const SUBJECT_SUGGESTIONS = [
  "Collaboration d’écriture",
  "Film",
  "Série",
  "Animation",
  "Podcast",
];

const EMPTY_FORM: FormState = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-3.5 text-base text-ink placeholder:text-mute transition-colors focus:border-ink focus:bg-white focus:outline-none aria-[invalid=true]:border-accent";
const labelClass = "meta block";

export function ContactForm() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Partial<FormState>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [honeypot, setHoneypot] = useState("");

  const validate = (): boolean => {
    const nextErrors: Partial<FormState> = {};
    if (!form.name.trim()) nextErrors.name = "Veuillez renseigner votre nom.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Veuillez renseigner une adresse email valide.";
    }
    if (!form.subject.trim()) nextErrors.subject = "Veuillez préciser l'objet du message.";
    if (form.message.trim().length < 10) {
      nextErrors.message = "Votre message doit contenir au moins 10 caractères.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending" || !validate()) return;

    setStatus("sending");
    setServerError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot }),
      });
      const data = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setServerError(data.error ?? "Le message n'a pas pu être envoyé. Merci de réessayer.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="py-6">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white">
          <CircleCheck className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-6 text-3xl font-extrabold tracking-[-0.03em] text-ink">Message envoyé</h3>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Merci {form.name}. Votre message « {form.subject} » a bien été transmis à Imelda
          BATAMOUSSI, qui vous répondra à l’adresse {form.email}.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setForm(EMPTY_FORM);
            setErrors({});
          }}
          className="btn btn-ghost mt-6"
        >
          Écrire un autre message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div>
        <p className="meta">Votre projet concerne</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUBJECT_SUGGESTIONS.map((suggestion) => {
            const isActive = form.subject === suggestion;
            return (
              <button
                key={suggestion}
                type="button"
                aria-pressed={isActive}
                onClick={() => setForm({ ...form, subject: suggestion })}
                className={`min-h-10 rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/20 text-ink hover:border-ink"
                }`}
              >
                {suggestion}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <label htmlFor="name" className={labelClass}>
          Nom complet
        </label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          className={fieldClass}
        />
        {errors.name && (
          <p id="name-error" className="mt-1.5 text-xs text-accent">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Adresse email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={fieldClass}
        />
        {errors.email && (
          <p id="email-error" className="mt-1.5 text-xs text-accent">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="subject" className={labelClass}>
          Objet du message
        </label>
        <input
          id="subject"
          name="subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "subject-error" : undefined}
          className={fieldClass}
        />
        {errors.subject && (
          <p id="subject-error" className="mt-1.5 text-xs text-accent">
            {errors.subject}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="message" className={labelClass}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          className={fieldClass}
        />
        {errors.message && (
          <p id="message-error" className="mt-1.5 text-xs text-accent">
            {errors.message}
          </p>
        )}
      </div>

      {/* Champ piège anti-spam : invisible pour les visiteurs */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="website">Ne pas remplir</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {status === "error" && serverError && (
        <p role="alert" className="border-l border-accent pl-4 text-sm text-ink">
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
      </button>
    </form>
  );
}
