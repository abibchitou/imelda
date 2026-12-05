import Image from "next/image";
import type { ReactNode } from "react";
import { DevNote } from "@/components/ui/DevNote";
import { cn } from "@/lib/utils";

interface PlateProps {
  /** Chemin de l'image (public/images/...). null = emplacement temporaire. */
  src: string | null;
  alt: string;
  /** Classe de ratio Tailwind, ex. "aspect-[4/5]" */
  ratio?: string;
  sizes: string;
  priority?: boolean;
  /** Texte typographique de l'emplacement temporaire (titre de l'œuvre, nom…) */
  label?: string;
  /** Indication visible en développement uniquement */
  hint?: string;
  objectPosition?: string;
  className?: string;
  children?: ReactNode;
}

/**
 * Composition photographique : affiche l'image si elle existe, sinon un
 * emplacement temporaire propre. Aucune photographie n'est jamais inventée.
 */
export function Plate({
  src,
  alt,
  ratio = "aspect-[4/5]",
  sizes,
  priority,
  label,
  hint,
  objectPosition,
  className,
  children,
}: PlateProps) {
  return (
    <div className={cn("plate", ratio, className)}>
      {src && /^https?:\/\//.test(src) ? (
        // Capture externe (miniature YouTube / Drive) : image simple, sans optimisation Next
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          className="absolute inset-0 h-full w-full object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
          style={objectPosition ? { objectPosition } : undefined}
        />
      ) : (
        <div className="plate-empty" role="img" aria-label={alt}>
          {label && (
            <span className="font-serif text-2xl font-extrabold text-ink/35 sm:text-4xl">
              {label}
            </span>
          )}
          <DevNote>
            <span className="meta max-w-[16rem]">{hint ?? "Photographie à intégrer"}</span>
          </DevNote>
        </div>
      )}
      {children}
    </div>
  );
}
