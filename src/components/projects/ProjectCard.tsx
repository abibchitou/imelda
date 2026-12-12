import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { resolveCoverImage, type Project } from "@/data/projects";
import { Plate } from "@/components/ui/Plate";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Numéro d'ordre (01, 02…) affiché sous l'image dans l'archive */
  index?: number;
  ratio?: string;
  sizes?: string;
  titleSize?: "lg" | "md";
  /** Informations détaillées visibles seulement au survol (écran à souris) */
  revealOnHover?: boolean;
  /** Variante compacte : titre et format dans l'image, rien dessous */
  captionTitle?: boolean;
  className?: string;
}

export function ProjectCard({
  project,
  index,
  ratio = "aspect-[4/5]",
  sizes = "(max-width: 768px) 100vw, 60vw",
  titleSize = "md",
  revealOnHover = false,
  captionTitle = false,
  className,
}: ProjectCardProps) {
  const number = index !== undefined ? String(index + 1).padStart(2, "0") : null;
  const cover = resolveCoverImage(project);
  const contribution =
    project.contributionStatus === "confirmed" ? project.imeldaContribution : null;

  return (
    <Link
      href={`/portfolio/${project.slug}`}
      className={cn("group block", className)}
      aria-label={`${project.title} — ${project.format}`}
    >
      <Plate
        src={cover}
        alt={cover ? `Visuel de ${project.title}` : `Emplacement du visuel de ${project.title}`}
        ratio={ratio}
        sizes={sizes}
        hint="Visuel officiel à intégrer (public/images/projects/)"
      >
        <div className="scrim-bottom" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-5">
          <div>
            <h3
              className={cn(
                "title-soft font-extrabold leading-[1] tracking-[-0.02em]",
                titleSize === "lg"
                  ? "text-[clamp(1.75rem,3.4vw,3rem)]"
                  : "text-[clamp(1.1rem,1.8vw,1.5rem)]"
              )}
            >
              {project.title}
            </h3>
            <p className="mt-1 text-xs font-medium text-white/85">{project.format}</p>
          </div>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/90 text-black transition-colors group-hover:bg-accent group-hover:text-white"
          >
            <ArrowUpRight className="h-4 w-4" />
          </span>
        </div>
      </Plate>

      {!captionTitle && (
        <div className="mt-3 flex items-baseline justify-between gap-4">
          <p className="meta">
            {number && <span className="meta-strong">{number} — </span>}
            {project.category}{project.genre ? ` · ${project.genre}` : ""}
          </p>
        </div>
      )}
      {!captionTitle && contribution && (
        <p className={cn("mt-1 max-w-md text-sm leading-relaxed text-mute", revealOnHover && "reveal-on-hover")}>
          {contribution}
        </p>
      )}
    </Link>
  );
}
