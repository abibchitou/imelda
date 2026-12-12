"use client";

import { useState } from "react";
import Image from "next/image";
import type { NarrativePhotoItem } from "@/data/projects";
import { isDev } from "@/lib/env";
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

  // Photos accompagnées d'un texte : lignes éditoriales. Les autres : galerie simple.
  const withText = visibleItems.filter((item) => item.textExcerpt);
  const photoOnly = visibleItems.filter((item) => !item.textExcerpt);

  // Visionneuse : toutes les planches qui ont une photographie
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

  const photo = (item: NarrativePhotoItem, ratio: string, sizes: string) => (
    <div className={cn("plate", ratio)}>
      {item.imageUrl ? (
        <button
          type="button"
          onClick={() => openLightbox(item.id)}
          aria-label={`Agrandir : ${item.imageAlt}`}
          className="plate-link absolute inset-0 block h-full w-full"
        >
          <Image src={item.imageUrl} alt={item.imageAlt} fill sizes={sizes} className="object-cover" />
        </button>
      ) : (
        <div className="plate-empty" role="img" aria-label={item.imageAlt}>
          <DevNote>
            <span className="meta">Photographie officielle à intégrer (droits vérifiés)</span>
          </DevNote>
        </div>
      )}
    </div>
  );

  return (
    <section aria-labelledby="planches-titre">
      <div className="rule-strong" />
      <div className="grid gap-4 pt-4 md:grid-cols-12 md:gap-8">
        <h2 id="planches-titre" className="text-3xl font-extrabold tracking-[-0.03em] sm:text-4xl md:col-span-6">
          Les photographies
        </h2>
        <p className="max-w-md text-sm leading-relaxed text-mute md:col-span-5 md:col-start-8">
          Projet de photographie narrative, dont Imelda BATAMOUSSI est la coordinatrice et la
          scénariste.
        </p>
      </div>

      {/* Galerie de photographies */}
      {photoOnly.length > 0 && (
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
          {photoOnly.map((item, idx) => (
            <div key={item.id} className={idx % 5 === 0 ? "col-span-2 md:col-span-1" : undefined}>
              {photo(item, ratios[idx % ratios.length], "(max-width: 768px) 50vw, 33vw")}
            </div>
          ))}
        </div>
      )}

      {/* Photographies accompagnées d'un texte, lorsqu'il en existe */}
      {withText.length > 0 && (
        <div className="mt-20 space-y-20 lg:space-y-28">
          {withText.map((item, idx) => {
            const flipped = idx % 2 === 1;
            return (
              <article key={item.id} className="grid items-end gap-8 lg:grid-cols-12 lg:gap-12">
                <div className={flipped ? "lg:order-2 lg:col-span-6 lg:col-start-7" : "lg:col-span-7"}>
                  {photo(item, ratios[idx % ratios.length], "(max-width: 1024px) 100vw, 58vw")}
                </div>
                <div className={cn("pb-2", flipped ? "lg:order-1 lg:col-span-5" : "lg:col-span-5 lg:col-start-8")}>
                  <p className="meta">{item.captionTitle}</p>
                  <blockquote className="mt-4 border-l-2 border-accent pl-6 font-quote text-3xl font-medium italic leading-[1.2]">
                    {item.textExcerpt}
                  </blockquote>
                </div>
              </article>
            );
          })}
        </div>
      )}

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
