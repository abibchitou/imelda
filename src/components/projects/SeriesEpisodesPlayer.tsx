"use client";

import { useState } from "react";
import Image from "next/image";
import type { SeriesEpisode } from "@/data/projects";
import { VideoEmbed } from "@/components/video/VideoEmbed";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { isDev } from "@/lib/env";
import { cn } from "@/lib/utils";

export function SeriesEpisodesPlayer({ episodes }: { episodes: SeriesEpisode[] }) {
  const [activeNumber, setActiveNumber] = useState(episodes[0]?.number ?? 1);

  if (episodes.length === 0) return null;

  const current = episodes.find((episode) => episode.number === activeNumber) ?? episodes[0];

  return (
    <section aria-labelledby="episodes-titre">
      <div className="rule-strong" />
      <div className="flex items-baseline justify-between pt-4">
        <h2 id="episodes-titre" className="font-serif text-3xl font-extrabold sm:text-4xl">
          Les épisodes
        </h2>
        <p className="meta">{episodes.length} épisodes</p>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Lecteur */}
        <div className="lg:col-span-8">
          {/* key = remet l'état « lecture » à zéro quand on change d'épisode */}
          {current.videoUrl || isDev ? (
            <VideoEmbed
              key={current.number}
              video={{
                title: `Épisode ${current.number} — ${current.title}`,
                platform: "youtube",
                url: current.videoUrl,
                note: "Lien YouTube de cet épisode à intégrer.",
                thumbnail: current.thumbnail,
              }}
            />
          ) : (
            <div className="flex aspect-video items-center justify-center border border-ink/15 bg-card p-6 text-center">
              <p className="font-serif text-xl text-ink/80">
                Cet épisode sera bientôt disponible.
              </p>
            </div>
          )}

          <div className="mt-6" aria-live="polite">
            <p className="meta">Séquence {String(current.number).padStart(2, "0")}</p>
            <p className="mt-1 font-serif text-3xl font-bold text-ink">{current.title}</p>
            {current.duration && <p className="meta mt-1">Durée : {current.duration}</p>}
            {current.synopsis ? (
              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/85">
                {current.synopsis}
              </p>
            ) : (
              <div className="mt-4">
                <PendingBadge label="Synopsis de l'épisode à renseigner" />
              </div>
            )}
          </div>
        </div>

        {/* Liste des épisodes : sommaire de revue */}
        <ol className="border-t border-ink/30 lg:col-span-4">
          {episodes.map((episode) => {
            const isActive = episode.number === current.number;
            return (
              <li key={episode.number} className="border-b border-ink/15">
                <button
                  type="button"
                  onClick={() => setActiveNumber(episode.number)}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "flex min-h-14 w-full items-baseline justify-between gap-4 py-3 text-left transition-colors",
                    isActive ? "text-ink" : "text-mute hover:text-ink"
                  )}
                >
                  <span className="flex items-center gap-4">
                    {episode.thumbnail && (
                      <span className="relative hidden h-12 w-20 shrink-0 overflow-hidden bg-card sm:block">
                        <Image src={episode.thumbnail} alt="" fill sizes="80px" className="object-cover" />
                      </span>
                    )}
                    <span className={cn("meta", isActive && "text-accent")}>
                      {String(episode.number).padStart(2, "0")}
                    </span>
                    <span
                      className={cn(
                        "font-serif text-2xl leading-none",
                        isActive ? "font-normal" : "font-bold"
                      )}
                    >
                      {episode.title}
                    </span>
                  </span>
                  {!episode.videoUrl && <span className="meta">Bientôt</span>}
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
