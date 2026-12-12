import Link from "next/link";
import { ArrowRight, ArrowUpRight, Camera, Clapperboard, Mic, Shapes, Tv } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { getFeaturedProjects, projects } from "@/data/projects";
import type { ProjectCategory } from "@/data/projects";
import { Hero } from "@/components/hero/Hero";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/animations/Reveal";

const formats: Array<{ category: ProjectCategory; text: string; icon: LucideIcon }> = [
  { category: "Cinéma", text: "Fiction / documentaire : longs et courts-métrages.", icon: Clapperboard },
  { category: "Séries", text: "Séries audiovisuelles et web-séries.", icon: Tv },
  { category: "Animation", text: "Développement de projets de séries d’animation.", icon: Shapes },
  { category: "Podcast", text: "Productions sonores et podcasts.", icon: Mic },
  { category: "Photographie narrative", text: "Coordination et écriture de projets photographiques.", icon: Camera },
];

// Parcours : uniquement des faits fournis par Imelda (biographie, liste ISMA, attestation)
const steps = [
  {
    title: "Formation à l’ISMA",
    text: "Réalisation télévision et cinéma, à l’Institut Supérieur des Métiers de l’Audiovisuel.",
  },
  {
    title: "Bourse d’études Netflix",
    text: "Une bourse d’études de Netflix a accompagné son parcours de formation.",
  },
  {
    title: "Résidence Tchitchavi, 2026",
    text: "Ateliers d’écriture d’épisodes de séries d’animation à visée ludo-éducative, à Porto-Novo.",
  },
];

function formatHref(category: ProjectCategory): string | null {
  const matches = projects.filter((p) => p.category === category);
  if (matches.length === 0) return null;
  if (matches.length === 1) return `/portfolio/${matches[0].slug}`;
  return `/portfolio?categorie=${encodeURIComponent(category)}`;
}

export default function HomePage() {
  const featured = getFeaturedProjects();

  // Repères calculés uniquement depuis les données réelles
  const formatsCount = new Set(projects.map((p) => p.category)).size;
  const episodesCount = projects.reduce((sum, p) => sum + (p.episodes?.length ?? 0), 0);
  const stats = [
    { value: projects.length, label: "Œuvres au portfolio" },
    { value: formatsCount, label: "Formats narratifs" },
    ...(episodesCount > 0 ? [{ value: episodesCount, label: "Épisodes de web-série" }] : []),
  ];

  return (
    <div>
      <Hero />

      {/* À propos : panneau encadré et citation */}
      <section className="page-frame pt-24 lg:pt-36" aria-labelledby="apropos-titre">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <div className="rounded-[2rem] border border-accent/60 bg-card p-8 sm:p-12">
              <h2 id="apropos-titre" className="label">
                À propos
              </h2>
              <p className="mt-7 text-[0.95rem] leading-[1.85] text-ink/80">
                Formée en réalisation télévision et cinéma à l’Institut Supérieur des Métiers de
                l’Audiovisuel (ISMA), où j’ai bénéficié d’une bourse d’études de Netflix, j’ai
                choisi de faire de l’écriture scénaristique mon principal domaine d’expression
                professionnelle.
              </p>
              <p className="mt-8 font-quote text-4xl font-medium italic leading-none tracking-[0.04em] text-accent sm:text-5xl">
                IMELDA BATAMOUSSI
              </p>
              <Link href="/about" className="link-text mt-6">
                Lire le portrait complet <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:col-start-8">
            <blockquote className="border-l-2 border-accent pl-8">
              <span className="font-quote text-7xl leading-none text-accent" aria-hidden="true">
                “
              </span>
              <p className="-mt-4 font-quote text-3xl font-medium italic leading-[1.2] sm:text-[2.5rem]">
                Sensible aux histoires qui révèlent la complexité des rapports humains et les
                réalités de nos sociétés, je puise mon inspiration dans les expériences humaines,
                les imaginaires et les héritages culturels.
              </p>
            </blockquote>
          </Reveal>
        </div>

        <dl className="mt-14 grid grid-cols-3 gap-4 border-t border-ink/15 pt-8 lg:max-w-xl">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl">{stat.value}</dd>
              <p className="mt-1 text-xs text-mute" aria-hidden="true">
                {stat.label}
              </p>
            </div>
          ))}
        </dl>
      </section>

      {/* Formats : cartes arrondies */}
      <section className="page-frame pt-24 lg:pt-36" aria-labelledby="formats-titre">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Formats narratifs</p>
            <h2 id="formats-titre" className="section-title mt-5 max-w-2xl">
              Du cinéma au podcast, <em>une seule plume.</em>
            </h2>
          </div>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {formats.map((format) => {
            const href = formatHref(format.category);
            const count = projects.filter((p) => p.category === format.category).length;
            const Icon = format.icon;
            const body = (
              <>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink text-paper">
                  <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="mt-10 block text-lg font-extrabold leading-tight tracking-[-0.02em]">
                  {format.category}
                </span>
                <span className="mt-2 block text-sm leading-relaxed text-mute">{format.text}</span>
                <span className="mt-6 flex items-center justify-between text-xs font-bold text-ink">
                  {count > 0 ? `${count} ${count > 1 ? "œuvres" : "œuvre"}` : "Pas encore en ligne"}
                  {href && (
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ink text-paper transition-colors group-hover:bg-accent">
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  )}
                </span>
              </>
            );
            const card = "surface-card group block h-full p-6 transition-transform duration-300";
            return (
              <li key={format.category}>
                {href ? (
                  <Link href={href} className={`${card} hover:-translate-y-1`}>
                    {body}
                  </Link>
                ) : (
                  <div className={card}>{body}</div>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Œuvres sélectionnées */}
      <section className="page-frame pt-24 lg:pt-36" aria-labelledby="oeuvres-titre">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="label">Œuvres sélectionnées</p>
            <h2 id="oeuvres-titre" className="section-title mt-5 max-w-xl">
              Des histoires <em>à l’écran.</em>
            </h2>
          </div>
          <Link href="/portfolio" className="btn btn-ghost">
            Toutes les œuvres <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {featured.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard
                project={project}
                ratio="aspect-[4/5]"
                sizes="(max-width: 1024px) 50vw, 24vw"
                captionTitle
              />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Parcours en trois temps */}
      <section className="page-frame pt-24 lg:pt-36" aria-labelledby="parcours-titre">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <p className="label">Parcours</p>
            <h2 id="parcours-titre" className="section-title mt-5">
              Un parcours <em>en trois temps.</em>
            </h2>
          </div>
          <ol className="lg:col-span-6">
            {steps.map((step, idx) => (
              <li key={step.title} className="flex gap-6 border-t border-ink/15 py-6 last:border-b">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-ink/30 text-sm font-extrabold">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div>
                  <p className="text-lg font-extrabold tracking-[-0.02em]">{step.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-mute">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact : bandeau noir */}
      <section className="page-frame pt-24 lg:pt-36" aria-labelledby="contact-final">
        <Reveal>
          <div className="surface-dark flex flex-col items-start justify-between gap-8 p-8 sm:p-12 lg:flex-row lg:items-center">
            <div>
              <h2
                id="contact-final"
                className="max-w-2xl text-[clamp(1.75rem,3.6vw,3rem)] font-extrabold leading-[1.05] tracking-[-0.03em]"
              >
                Et si nous racontions une <span className="text-accent">nouvelle histoire</span> ensemble&nbsp;?
              </h2>
              <p className="mt-4 max-w-lg text-sm leading-relaxed text-paper/70">
                Collaborations d’écriture : cinéma, séries, animation, podcast.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary shrink-0">
              Me contacter <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
