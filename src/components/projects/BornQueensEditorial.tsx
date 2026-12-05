"use client";

import { useState } from "react";
import Image from "next/image";
import type { NarrativePhotoItem } from "@/data/projects";
import { isDev } from "@/lib/env";
import { PendingBadge } from "@/components/ui/PendingBadge";
import { DevNote } from "@/components/ui/DevNote";
import { LightboxViewer, type LightboxImageItem } from "@/components/gallery/LightboxGallery";
import { cn } from "@/lib/utils";

// Cadrages alternés pour un rythme de planche photographique
const ratios = ["aspect-[4/5]", "aspect-[4/3]", "aspect-[3/4]"];

export function BornQueensEditorial({ items }: { items: NarrativePhotoItem[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // En production, seules les planches réellement renseignées (image ou texte) sont affichées.
  const visibleItems = items.filter((item) => isDev || item.imageUrl || item.textExcerpt);
  if (visibleItems.length === 0) return null;

  // Visionneuse : uniquement les planches qui ont une photographie
  const lightboxItems: LightboxImageItem[] = visibleItems
    .filter((item) => item.imageUrl)
    .map((item) => ({
      id: item.id,
      src: item.imageUrl as string,
      alt: item.imageAlt,
      caption: item.captionTitle,
    }));

  const openLightbox = (itemId: string) => {
    const index = lightboxItems.findIndex((entry) => entry.id === itemId);
    if (index >= 0) setLightboxIndex(index);
  };

  return (
    <section aria-labelledby="planches-titre">
      <div className="rule-strong" />
      <div className="grid gap-4 pt-4 md:grid-cols-12 md:gap-8">
        <h2
          id="planches-titre"
          className="font-serif text-3xl font-extrabold sm:text-4xl md:col-span-6"
        >
          L’image et le mot en regard
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-mute md:col-span-5 md:col-start-8">
          Les photographies sont celles du projet. La contribution d’Imelda BATAMOUSSI porte
          exclusivement sur l’écriture des textes qui les accompagnent et prolongent leur lecture.
        </p>
      </div>

      <div className="mt-16 space-y-24 lg:space-y-32">
        {visibleItems.map((item, idx) => {
          const flipped = idx % 2 === 1;
          return (
            <article key={item.id} className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
              <div
                className={cn(
                  flipped ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"
                )}
              >
                <div className={cn("plate", ratios[idx % ratios.length])}>
                  {item.imageUrl ? (
                    <button
                      type="button"
                      onClick={() => openLightbox(item.id)}
                      aria-label={`Agrandir : ${item.imageAlt}`}
                      className="plate-link absolute inset-0 block h-full w-full"
                    >
                      <Image
                        src={item.imageUrl}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 100vw, 58vw"
                        className="object-cover"
                      />
                    </button>
                  ) : (
                    <div className="plate-empty" role="img" aria-label={item.imageAlt}>
                      <span className="font-serif text-3xl font-extrabold text-ink/35">
                        {item.captionTitle}
                      </span>
                      <DevNote>
                        <span className="meta">Photographie officielle à intégrer (droits vérifiés)</span>
                      </DevNote>
                    </div>
                  )}
                </div>
              </div>

              <div
                className={cn(
                  "pb-2",
                  flipped ? "lg:order-1 lg:col-span-5" : "lg:col-span-5 lg:col-start-8"
                )}
              >
                <p className="meta">
                  <span className="meta-strong">{String(idx + 1).padStart(2, "0")}</span> —{" "}
                  {item.captionTitle}
                </p>
                {item.textExcerpt ? (
                  <>
                    <p className="meta mt-6">Texte d’Imelda BATAMOUSSI</p>
                    <blockquote className="mt-3 border-l border-accent pl-6 font-serif text-3xl font-extrabold leading-[1.2] text-ink">
                      {item.textExcerpt}
                    </blockquote>
                  </>
                ) : (
                  <DevNote>
                    <div className="mt-4 border-l border-ink/20 pl-6">
                      <PendingBadge label="Texte original d'Imelda à intégrer" />
                      <p className="mt-3 text-sm text-mute">
                        Espace réservé au texte d’accompagnement authentique rédigé par Imelda
                        BATAMOUSSI.
                      </p>
                    </div>
                  </DevNote>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {lightboxIndex !== null && (
        <LightboxViewer
          items={lightboxItems}
          index={lightboxIndex}
          onIndexChange={setLightboxIndex}
          onClose={() => setLightboxIndex(null)}
        />
      )}
    </section>
  );
}
