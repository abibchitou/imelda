import Link from "next/link";
import { mainNavigation } from "@/data/navigation";
import { siteConfig } from "@/data/site-config";
import { DevNote } from "@/components/ui/DevNote";

export function Footer() {
  const activeSocials = siteConfig.socials.filter((s) => Boolean(s.href));

  return (
    <footer className="mt-24 border-t border-ink/15">
      <div className="page-frame pb-10 pt-14">
        <p className="text-[clamp(2.25rem,8vw,7rem)] font-extrabold uppercase leading-[0.92] tracking-[-0.04em] text-ink">
          Imelda <span className="text-accent">Batamoussi</span>
        </p>

        <div className="mt-14 grid gap-10 md:grid-cols-12">
          <p className="meta md:col-span-4">
            {siteConfig.role}
            <br />
            {siteConfig.location}
          </p>

          <nav aria-label="Navigation de pied de page" className="md:col-span-4">
            <ul className="space-y-1">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-9 items-center text-sm text-ink/80 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-2 text-sm text-ink/80 md:col-span-4">
            {siteConfig.contact.email ? (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="block transition-colors hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>
            ) : (
              <>
                <DevNote>
                  <p className="meta">Email professionnel : à configurer</p>
                </DevNote>
                <Link href="/contact" className="block transition-colors hover:text-ink">
                  Écrire à Imelda
                </Link>
              </>
            )}

            {activeSocials.length > 0 ? (
              <ul className="flex flex-wrap gap-x-6 pt-2">
                {activeSocials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 items-center text-xs tracking-[0.12em] text-mute transition-colors hover:text-ink"
                    >
                      {social.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <DevNote>
                <p className="meta">Réseaux sociaux : liens à configurer</p>
              </DevNote>
            )}
          </div>
        </div>

        <div className="rule mt-14" />
        <div className="meta mt-5 flex flex-col justify-between gap-2 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}
          </p>
          <p>Scénario &amp; écriture narrative</p>
        </div>
      </div>
    </footer>
  );
}
