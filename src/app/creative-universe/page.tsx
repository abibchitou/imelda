import type { Metadata } from "next";
import Image from "next/image";
import { creativeUniverseEntries } from "@/data/creative-universe";
import { isDev } from "@/lib/env";
import { Reveal } from "@/components/animations/Reveal";
import { PendingBadge } from "@/components/ui/PendingBadge";

export const metadata: Metadata = {
  title: "Univers créatif",
  description:
    "Coulisses de production, photographies de tournage, inspirations et notes d'écriture d'Imelda BATAMOUSSI.",
};

export default function CreativeUniversePage() {
  // En production, seules les entrées réellement renseignées sont affichées :
  // aucune section vide n'est présentée pour « remplir » la page.
  const entries = creativeUniverseEntries.filter(
    (entry) => isDev || entry.content || entry.imageUrl
  );

  return (
    <div className="page-frame pb-12 pt-32 lg:pt-40">
      <Reveal>
        <p className="meta">Univers créatif</p>
        <h1 className="section-title mt-4 max-w-5xl text-[clamp(3rem,9vw,8.5rem)]">
          Coulisses, images <em>&amp; écriture</em>
        </h1>
      </Reveal>

      {entries.length === 0 ? (
        <Reveal>
          <div className="mt-20 grid-asym gap-y-6">
            <div className="col-span-12 lg:col-span-7 lg:col-start-5">
              <div className="rule-strong" />
              <p className="mt-8 font-serif text-3xl font-extrabold leading-snug sm:text-5xl">
                Cet espace s’enrichira progressivement : coulisses, images et fragments
                d’écriture viendront bientôt le composer.
              </p>
            </div>
          </div>
        </Reveal>
      ) : (
        <div className="mt-20 border-t border-ink/30">
          {entries.map((entry, idx) => (
            <Reveal key={entry.id}>
              <article className="grid-asym gap-y-6 border-b border-ink/15 py-12">
                <p className="meta col-span-12 lg:col-span-2">
                  <span className="meta-strong">{String(idx + 1).padStart(2, "0")}</span> —{" "}
                  {entry.label}
                </p>
                <div className="col-span-12 lg:col-span-9 lg:col-start-4">
                  <h2 className="font-serif text-4xl font-extrabold leading-none sm:text-6xl">
                    {entry.title}
                  </h2>
                  {entry.imageUrl && (
                    <div className={entry.imageRatio === "portrait" ? "plate mt-8 aspect-[3/4] max-w-md" : "plate mt-8 aspect-[16/10]"}>
                      <Image
                        src={entry.imageUrl}
                        alt={entry.imageAlt ?? entry.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 70vw"
                        className="object-cover"
                      />
                    </div>
                  )}
                  {entry.content ? (
                    <p className="mt-8 max-w-2xl text-base leading-[1.8] text-ink/85">
                      {entry.content}
                    </p>
                  ) : (
                    !entry.imageUrl && (
                      <div className="mt-6">
                        <PendingBadge label="Contenu authentique à ajouter ultérieurement" />
                      </div>
                    )
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
