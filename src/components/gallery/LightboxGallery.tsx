"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

export interface LightboxImageItem {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

interface LightboxViewerProps {
  items: LightboxImageItem[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}

/** Visionneuse plein écran : clavier (← → Échap), verrouillage du défilement, focus sur Fermer. */
export function LightboxViewer({ items, index, onIndexChange, onClose }: LightboxViewerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = items.length;
  const current = items[index];

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % total);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + total) % total);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, total, onClose, onIndexChange]);

  if (!current) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visionneuse d'images"
      className="fixed inset-0 z-50 flex items-center justify-center bg-paper/95 p-6"
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Fermer"
        onClick={onClose}
        className="absolute right-6 top-6 flex h-11 w-11 items-center justify-center text-ink hover:text-accent"
      >
        <X className="h-6 w-6" aria-hidden="true" />
      </button>

      {total > 1 && (
        <>
          <button
            type="button"
            aria-label="Image précédente"
            onClick={() => onIndexChange((index - 1 + total) % total)}
            className="absolute left-3 flex h-12 w-12 items-center justify-center text-ink hover:text-accent sm:left-4"
          >
            <ChevronLeft className="h-7 w-7" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Image suivante"
            onClick={() => onIndexChange((index + 1) % total)}
            className="absolute right-3 flex h-12 w-12 items-center justify-center text-ink hover:text-accent sm:right-4"
          >
            <ChevronRight className="h-7 w-7" aria-hidden="true" />
          </button>
        </>
      )}

      <figure className="flex w-full max-w-5xl flex-col items-center gap-4">
        <div className="relative h-[72vh] w-full">
          <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
        </div>
        {current.caption && (
          <figcaption className="text-center text-xs uppercase tracking-[0.2em] text-mute">
            {current.caption}
            {total > 1 && ` — ${index + 1} / ${total}`}
          </figcaption>
        )}
      </figure>
    </div>
  );
}

export function LightboxGallery({ items }: { items: LightboxImageItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  if (items.length === 0) return null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Agrandir : ${item.alt}`}
            className="group relative aspect-[4/5] overflow-hidden border border-ink/10 bg-card text-left"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/10 transition-colors group-hover:bg-black/30" />
            <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center bg-white/90 text-black opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <LightboxViewer
          items={items}
          index={activeIndex}
          onIndexChange={setActiveIndex}
          onClose={() => setActiveIndex(null)}
        />
      )}
    </>
  );
}
