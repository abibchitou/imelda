import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { Plate } from "@/components/ui/Plate";
import { Reveal, RevealFrame } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "Parcours d'Imelda BATAMOUSSI, scénariste béninoise formée à l'ISMA et boursière Netflix.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 lg:pt-36">
      {/* Ouverture : portrait + première phrase */}
      <section className="page-frame">
        <div className="grid-asym gap-y-10">
          <div className="col-span-12 lg:col-span-7 lg:row-start-1">
            <Reveal>
              <p className="meta">Portrait</p>
              <h1 className="section-title mt-4 text-[clamp(3rem,8.5vw,8.5rem)]">
                Écrire des récits <em>ancrés dans l’humain</em>
              </h1>
            </Reveal>
          </div>

          <div className="col-span-12 sm:col-span-9 lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:mt-24">
            <RevealFrame>
              <Plate
                src={siteConfig.media.aboutPortrait}
                alt="Portrait professionnel d'Imelda BATAMOUSSI"
                ratio="aspect-[3/4]"
                sizes="(max-width: 1024px) 90vw, 32vw"
                label="Imelda Batamoussi"
                hint="Portrait professionnel à intégrer : siteConfig.media.aboutPortrait"
              />
            </RevealFrame>
            <p className="meta mt-3">Imelda Batamoussi — {siteConfig.location}</p>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:row-start-2">
            <Reveal>
              <p className="font-serif text-3xl font-bold leading-[1.2] sm:text-5xl">
                Je suis Imelda BATAMOUSSI, <em className="font-normal">scénariste béninoise.</em>
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Citation : vision de l'écriture */}
      <section className="page-frame mt-28 lg:mt-40" aria-label="Approche artistique et vision de l'écriture">
        <div className="rule-strong" />
        <div className="grid-asym gap-y-6 pt-8">
          <p className="meta col-span-12 lg:col-span-3">Vision de l’écriture</p>
          <blockquote className="col-span-12 lg:col-span-9">
            <Reveal>
              <p className="font-serif text-[clamp(1.5rem,3.2vw,2.75rem)] font-bold leading-[1.2] tracking-[-0.025em]">
                <span className="text-accent" aria-hidden="true">
                  «&nbsp;
                </span>
                Sensible aux histoires qui révèlent la complexité des rapports humains et les
                réalités de nos sociétés, je puise mon inspiration dans les expériences humaines,
                les imaginaires et les héritages culturels.
                <span className="text-accent" aria-hidden="true">
                  &nbsp;»
                </span>
              </p>
            </Reveal>
          </blockquote>
        </div>
      </section>

      {/* Parcours professionnel */}
      <section className="page-frame mt-28 lg:mt-40">
        <div className="grid-asym gap-y-6">
          <p className="meta col-span-12 lg:col-span-3">Parcours professionnel</p>
          <div className="col-span-12 lg:col-span-6 lg:col-start-5">
            <Reveal>
              <p className="text-lg leading-[1.85] text-ink/90 sm:text-xl">
                J’ai choisi de faire de l’écriture scénaristique mon principal domaine d’expression
                professionnelle. Mon activité s’étend à plusieurs formats narratifs, du cinéma au
                podcast, en passant par les séries d’animation. J’ai notamment participé à
                l’écriture de longs-métrages et de courts-métrages de fiction, ainsi qu’au
                développement de projets d’animation et de productions sonores.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Résidence Tchitchavi : d'après l'attestation de participation */}
      <section className="page-frame mt-28 lg:mt-40" aria-labelledby="residence-titre">
        <div className="grid-asym items-center gap-y-10">
          <div className="col-span-12 lg:col-span-6">
            <RevealFrame>
              <Plate
                src="/images/parcours/residence-tchitchavi-2026.jpg"
                alt="Imelda BATAMOUSSI recevant son attestation de participation à la Résidence Tchitchavi"
                ratio="aspect-[4/3]"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </RevealFrame>
            <p className="meta mt-3">Résidence Tchitchavi — Porto-Novo, 2026</p>
          </div>
          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <p className="meta">Résidence d’écriture</p>
            <h2
              id="residence-titre"
              className="mt-4 font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1] tracking-[-0.02em]"
            >
              Résidence <em className="font-normal text-accent">Tchitchavi</em>
            </h2>
            <p className="mt-6 max-w-md text-base leading-[1.8] text-ink/85">
              Du 3 juin au 22 août 2026, j’ai pris part aux activités de renforcement des
              capacités destinées aux scénaristes béninois en voie de professionnalisation, ainsi
              qu’aux ateliers d’écriture d’épisodes de séries d’animation à visée ludo-éducative,
              organisés dans le cadre de la Résidence Tchitchavi, à Porto-Novo.
            </p>
          </div>
        </div>
      </section>

      {/* Formation & bourse : surface ivoire */}
      <section className=" mt-28 lg:mt-40" aria-label="Formation">
        <div className="page-frame py-20 lg:py-28">
          <div className="grid-asym gap-y-14">
            <div className="col-span-12 lg:col-span-5">
              <p className="meta">Formation</p>
              <h2 className="mt-4 font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1] tracking-[-0.02em]">
                Formation à l’<em className="font-normal">ISMA</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-[1.8]">
                Formée en réalisation télévision et cinéma à l’Institut Supérieur des Métiers de
                l’Audiovisuel (ISMA), j’ai acquis une compréhension concrète de la mise en image
                et de la fabrication des œuvres.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-5 lg:col-start-8 lg:mt-24">
              <p className="meta">Bourse d’études</p>
              <h2 className="mt-4 font-serif text-[clamp(2.25rem,5vw,4.5rem)] font-bold leading-[1] tracking-[-0.02em]">
                Bourse <em className="font-normal">Netflix</em>
              </h2>
              <p className="mt-6 max-w-md text-base leading-[1.8]">
                À l’ISMA, j’ai bénéficié d’une bourse d’études de Netflix, qui a accompagné mon
                parcours de formation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vers les œuvres */}
      <section className="page-frame mt-24 lg:mt-36">
        <div className="rule" />
        <div className="flex flex-wrap items-end justify-between gap-6 pt-8">
          <p className="font-serif text-4xl font-extrabold sm:text-6xl">Voir les œuvres</p>
          <Link href="/portfolio" className="link-text">
            Explorer le portfolio <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
