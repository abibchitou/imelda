import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProjectBySlug, projects, resolveCoverImage } from "@/data/projects";
import { isDev } from "@/lib/env";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { SeriesEpisodesPlayer } from "@/components/projects/SeriesEpisodesPlayer";
import { BornQueensEditorial } from "@/components/projects/BornQueensEditorial";
import { Plate } from "@/components/ui/Plate";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { DevNote } from "@/components/ui/DevNote";
import { Reveal, RevealFrame } from "@/components/animations/Reveal";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projet introuvable" };

  return {
    title: project.title,
    description: `${project.title} — ${project.format} (${project.category}). Imelda BATAMOUSSI.`,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  const position = projects.findIndex((p) => p.slug === project.slug);
  const number = String(position + 1).padStart(2, "0");

  // En production, on n'affiche que les informations réellement renseignées.
  const videos = (project.videos ?? []).filter((video) => isDev || video.url);
  const credits = project.credits.filter((credit) => isDev || credit.name);
  const showSynopsis = Boolean(project.synopsis) || isDev;
  const contribution =
    project.contributionStatus === "confirmed" ? project.imeldaContribution : null;
  const others = projects.filter((p) => p.slug !== project.slug);
  const previous = projects[(position - 1 + projects.length) % projects.length];
  const next = projects[(position + 1) % projects.length];

  return (
    <article className="pb-8 pt-24 lg:pt-28">
      <div className="page-frame">
        <Link href="/portfolio" className="meta inline-flex min-h-11 items-center hover:text-ink">
          ← Archive des œuvres
        </Link>

        {/* En-tête : titre monumental */}
        <header className="mt-6">
          <Reveal>
            <p className="meta">
              <span className="meta-strong">N° {number}</span> — {project.category} / {project.format}
              {project.year ? ` / ${project.year}` : ""}
            </p>
            <DevNote>
              {!project.year && (
                <p className="mt-2">
                  <PendingBadge label="Année à renseigner" />
                </p>
              )}
            </DevNote>
            <h1 className="mt-5 font-serif text-[clamp(2.4rem,8.5vw,7.5rem)] font-extrabold leading-[0.92] tracking-[-0.04em] [overflow-wrap:anywhere]">
              {project.title}
            </h1>
          </Reveal>
        </header>

        {/* Visuel principal */}
        <RevealFrame className="mt-10 lg:mt-14">
          <Plate
            src={resolveCoverImage(project)}
            alt={
              resolveCoverImage(project)
                ? `Visuel principal de ${project.title}`
                : `Emplacement du visuel principal de ${project.title}`
            }
            ratio={
              project.coverRatio === "portrait"
                ? "aspect-[2/3] max-w-md"
                : project.coverRatio === "square"
                  ? "aspect-square max-w-2xl"
                  : "aspect-[4/3] md:aspect-[21/9]"
            }
            sizes="(max-width: 1536px) 100vw, 1536px"
            priority
            label={project.title}
            hint="Affiche ou visuel officiel à intégrer (public/images/projects/)"
          />
        </RevealFrame>
        {project.coverCredit && project.coverImage && (
          <p className="meta mt-3">Photographie : {project.coverCredit}</p>
        )}

        {/* Texte de revue : colonne de métadonnées + présentation */}
        <section className="grid-asym mt-14 gap-y-12 lg:mt-20">
          <aside className="col-span-12 lg:col-span-3" aria-label="Fiche de l’œuvre">
            <dl className="border-t border-ink/30">
              <div className="border-b border-ink/15 py-3">
                <dt className="meta">Format</dt>
                <dd className="mt-1 text-sm text-ink">{project.format}</dd>
              </div>
              {project.genre && (
                <div className="border-b border-ink/15 py-3">
                  <dt className="meta">Genre</dt>
                  <dd className="mt-1 text-sm text-ink">{project.genre}</dd>
                </div>
              )}
              {contribution && (
                <div className="border-b border-ink/15 py-3">
                  <dt className="meta">Contribution d’Imelda</dt>
                  <dd className="mt-1 text-sm text-ink">{contribution}</dd>
                </div>
              )}
              {credits.map((credit, idx) => (
                <div key={idx} className="border-b border-ink/15 py-3">
                  <dt className="meta">{credit.role}</dt>
                  <dd className="mt-1 text-sm text-ink">
                    {credit.name ?? <span className="text-mute">À renseigner</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {project.contributionStatus === "to-confirm" && (
              <div className="mt-4">
                <PendingBadge label="Contribution et crédits exacts à confirmer" />
              </div>
            )}
          </aside>

          <div className="col-span-12 lg:col-span-7 lg:col-start-5">
            <Reveal>
              <p className="font-serif text-3xl font-extrabold leading-snug sm:text-5xl">
                {project.shortNature}
              </p>
              {showSynopsis && (
                <div className="mt-10">
                  <p className="meta">Présentation</p>
                  {project.synopsis ? (
                    <p className="mt-3 max-w-2xl text-base leading-[1.8] text-ink/90">
                      {project.synopsis}
                    </p>
                  ) : (
                    <div className="mt-3">
                      <PendingBadge label="Synopsis à renseigner" />
                    </div>
                  )}
                </div>
              )}
              {project.editorialNotes && (
                <DevNote>
                  <p className="mt-6 border-l border-accent pl-4 text-sm text-mute">
                    Note interne : {project.editorialNotes}
                  </p>
                </DevNote>
              )}
            </Reveal>
          </div>
        </section>

        {/* Vidéos (bandes-annonces, extraits, Drive, TikTok) */}
        {videos.length > 0 && (
          <section className="mt-20 lg:mt-28" aria-labelledby="medias-titre">
            <div className="rule-strong" />
            <div className="flex items-baseline justify-between pt-4">
              <h2 id="medias-titre" className="font-serif text-3xl font-extrabold sm:text-4xl">
                À voir
              </h2>
              <p className="meta">
                {videos.length} {videos.length > 1 ? "médias" : "média"}
              </p>
            </div>
            <div
              className={
                videos.length === 1
                  ? "mt-8 max-w-4xl"
                  : "mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2"
              }
            >
              {videos.map((video, idx) => (
                <VideoEmbed key={idx} video={video} />
              ))}
            </div>
          </section>
        )}

        {/* Cas spécifique : web-série */}
        {project.episodes && project.episodes.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <SeriesEpisodesPlayer episodes={project.episodes} />
          </div>
        )}

        {/* Cas spécifique : photographie narrative */}
        {project.narrativeGallery && project.narrativeGallery.length > 0 && (
          <div className="mt-20 lg:mt-28">
            <BornQueensEditorial items={project.narrativeGallery} />
          </div>
        )}

        {/* Navigation vers les autres œuvres */}
        <nav aria-label="Autres œuvres" className="mt-28 lg:mt-40">
          <div className="rule-strong" />
          <div className="grid gap-6 pt-6 md:grid-cols-2">
            <Link href={`/portfolio/${previous.slug}`} className="group block py-2">
              <p className="meta">← Précédente</p>
              <p className="title-soft mt-2 font-serif text-4xl font-extrabold transition-colors group-hover:text-accent sm:text-5xl">
                {previous.title}
              </p>
            </Link>
            <Link href={`/portfolio/${next.slug}`} className="group block py-2 md:text-right">
              <p className="meta">Suivante →</p>
              <p className="title-soft mt-2 font-serif text-4xl font-extrabold transition-colors group-hover:text-accent sm:text-5xl">
                {next.title}
              </p>
            </Link>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-1 border-t border-ink/15 pt-4">
            {others.map((other) => (
              <li key={other.slug}>
                <Link
                  href={`/portfolio/${other.slug}`}
                  className="inline-flex min-h-11 items-center text-sm text-mute transition-colors hover:text-ink"
                >
                  <span className="title-soft block">{other.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </article>
  );
}
