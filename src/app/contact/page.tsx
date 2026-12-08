import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mail, MapPin, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { isDev } from "@/lib/env";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Imelda BATAMOUSSI pour des projets d'écriture scénaristique, séries, cinéma ou collaborations artistiques.",
};

const devHint = (variable: string) => (
  <span className="text-sm text-paper/60">Variable {variable} à configurer (visible en développement uniquement)</span>
);

function Channel({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-t border-paper/15 py-5">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-paper/10 text-accent">
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-paper/60">{label}</p>
        <div className="mt-1 break-words text-lg font-bold">{children}</div>
      </div>
    </div>
  );
}

export default function ContactPage() {
  const { email, phone, whatsapp } = siteConfig.contact;
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <div className="page-frame pb-12 pt-28 lg:pt-36">
      <Reveal>
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label">Contact</p>
            <h1 className="section-title mt-5 !text-[clamp(2.5rem,7vw,6rem)]">
              Et si nous racontions une <em>nouvelle histoire</em>&nbsp;?
            </h1>
          </div>
          <p className="max-w-md text-base leading-relaxed text-mute lg:col-span-4">
            Un projet de film, de série, d’animation ou de podcast ? Écrivez-moi : je lis chaque
            message avec attention.
          </p>
        </div>
      </Reveal>

      <div className="mt-14 grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Coordonnées directes */}
        <Reveal className="lg:col-span-5">
          <aside className="surface-dark flex h-full flex-col p-8 sm:p-10" aria-label="Coordonnées">
            <p className="text-sm font-bold text-accent">Contact direct</p>
            <h2 className="mt-2 text-3xl font-extrabold leading-tight tracking-[-0.03em]">
              Choisissez le canal qui vous convient.
            </h2>

            <div className="mt-8">
              {(email || isDev) && (
                <Channel icon={<Mail className="h-5 w-5" aria-hidden="true" />} label="Email">
                  {email ? (
                    <a href={`mailto:${email}`} className="hover:text-accent">
                      {email}
                    </a>
                  ) : (
                    devHint("NEXT_PUBLIC_CONTACT_EMAIL")
                  )}
                </Channel>
              )}

              {phone && (
                <Channel icon={<Phone className="h-5 w-5" aria-hidden="true" />} label="Téléphone">
                  <a href={`tel:${phone}`} className="hover:text-accent">
                    {phone}
                  </a>
                </Channel>
              )}

              {(whatsapp || isDev) && (
                <Channel icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />} label="WhatsApp">
                  {whatsapp ? (
                    <a
                      href={whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-accent"
                    >
                      Ouvrir une discussion <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ) : (
                    devHint("NEXT_PUBLIC_CONTACT_WHATSAPP")
                  )}
                </Channel>
              )}

              <Channel icon={<MapPin className="h-5 w-5" aria-hidden="true" />} label="Basée au">
                {siteConfig.location}
              </Channel>
            </div>

            {activeSocials.length > 0 && (
              <div className="mt-auto border-t border-paper/15 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-paper/60">Suivre son travail</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-paper/30 px-4 text-sm font-semibold transition-colors hover:border-accent hover:bg-accent"
                    >
                      {s.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </aside>
        </Reveal>

        {/* Formulaire */}
        <Reveal className="lg:col-span-7">
          <div className="rounded-[1.5rem] border border-ink/10 bg-white p-8 shadow-[0_20px_60px_-30px_rgba(17,17,17,0.25)] sm:p-10">
            <h2 className="text-2xl font-extrabold tracking-[-0.03em]">Envoyer un message</h2>
            <p className="mt-2 text-sm text-mute">Tous les champs sont nécessaires.</p>
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
