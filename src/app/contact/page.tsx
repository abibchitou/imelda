import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Mail, MessageCircle, Phone, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { isDev } from "@/lib/env";
import { ContactForm } from "@/components/contact/ContactForm";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contacter Imelda BATAMOUSSI pour des projets d'écriture scénaristique, séries, cinéma ou collaborations artistiques.",
};

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="border-t border-ink/25 pt-4">
      <div className="meta flex items-center gap-3">
        {icon} {label}
      </div>
      <div className="mt-2 font-serif text-2xl font-bold text-ink">{children}</div>
    </div>
  );
}

const devHint = (variable: string) => (
  <span className="text-sm text-mute">Variable {variable} à configurer (visible en développement uniquement)</span>
);

export default function ContactPage() {
  const { email, phone, whatsapp } = siteConfig.contact;
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <div className="page-frame pb-12 pt-32 lg:pt-40">
      <Reveal>
        <p className="meta">Contact</p>
        <h1 className="section-title mt-4 max-w-5xl text-[clamp(3rem,8.5vw,8rem)]">
          Et si nous racontions une <em>nouvelle histoire&nbsp;?</em>
        </h1>
      </Reveal>

      <div className="mt-20 grid gap-14 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-4">
          {(email || isDev) && (
            <ContactRow icon={<Mail className="h-4 w-4 text-accent" aria-hidden="true" />} label="Email professionnel">
              {email ? (
                <a href={`mailto:${email}`} className="hover:underline">
                  {email}
                </a>
              ) : (
                devHint("NEXT_PUBLIC_CONTACT_EMAIL")
              )}
            </ContactRow>
          )}

          {(phone || isDev) && (
            <ContactRow icon={<Phone className="h-4 w-4 text-accent" aria-hidden="true" />} label="Téléphone">
              {phone ? (
                <a href={`tel:${phone}`} className="hover:underline">
                  {phone}
                </a>
              ) : (
                devHint("NEXT_PUBLIC_CONTACT_PHONE")
              )}
            </ContactRow>
          )}

          {(whatsapp || isDev) && (
            <ContactRow icon={<MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />} label="WhatsApp">
              {whatsapp ? (
                <a
                  href={whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:underline"
                >
                  Ouvrir une discussion WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : (
                devHint("NEXT_PUBLIC_CONTACT_WHATSAPP")
              )}
            </ContactRow>
          )}

          {(activeSocials.length > 0 || isDev) && (
            <div className="border-t border-ink/25 pt-4">
              <p className="meta">Réseaux sociaux</p>
              {activeSocials.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {activeSocials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1 text-sm text-ink hover:text-accent"
                    >
                      {s.label} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="mt-2">{devHint("NEXT_PUBLIC_SOCIAL_*")}</p>
              )}
            </div>
          )}
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
