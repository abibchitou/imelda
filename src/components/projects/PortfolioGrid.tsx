"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { portfolioCategories, type Project, type ProjectCategory } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { cn } from "@/lib/utils";

type Filter = "Tout" | ProjectCategory;

// Composition irrégulière : largeurs, cadrages et décalages en alternance
const layouts = [
  { wrap: "md:col-span-7", ratio: "aspect-[4/3]", sizes: "(max-width: 768px) 100vw, 58vw", offset: "" },
  { wrap: "md:col-span-5", ratio: "aspect-[3/4]", sizes: "(max-width: 768px) 100vw, 42vw", offset: "md:mt-28" },
  { wrap: "md:col-span-4", ratio: "aspect-[4/5]", sizes: "(max-width: 768px) 100vw, 33vw", offset: "md:mt-6" },
  { wrap: "md:col-span-8", ratio: "aspect-[16/10]", sizes: "(max-width: 768px) 100vw, 66vw", offset: "md:mt-24" },
  { wrap: "md:col-span-6 md:col-start-2", ratio: "aspect-[5/4]", sizes: "(max-width: 768px) 100vw, 50vw", offset: "" },
  { wrap: "md:col-span-4 md:col-start-9", ratio: "aspect-[3/4]", sizes: "(max-width: 768px) 100vw, 33vw", offset: "md:mt-16" },
];

export function PortfolioGrid({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<Filter>("Tout");

  // On ne propose que les catégories qui contiennent au moins un projet
  const availableCategories = portfolioCategories.filter(
    (category) =>
      category === "Tout" || projects.some((project) => project.category === category)
  );

  // Permet les liens directs depuis l'accueil : /portfolio?categorie=Cinéma
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("categorie");
    const match = availableCategories.find((category) => category === requested);
    if (match) setActive(match);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (category: Filter) => {
    setActive(category);
    const url = category === "Tout" ? "/portfolio" : `/portfolio?categorie=${encodeURIComponent(category)}`;
    window.history.replaceState(null, "", url);
  };

  const visibleProjects =
    active === "Tout" ? projects : projects.filter((project) => project.category === active);

  return (
    <div>
      <div
        role="group"
        aria-label="Filtrer les œuvres par catégorie"
        className="flex flex-wrap gap-x-8 gap-y-1 border-y border-ink/25 py-2"
      >
        {availableCategories.map((category) => {
          const isActive = active === category;
          return (
            <button
              key={category}
              type="button"
              aria-pressed={isActive}
              onClick={() => select(category)}
              className={cn(
                "min-h-11 border-b py-2 text-sm tracking-[0.04em] transition-colors",
                isActive
                  ? "border-accent text-ink"
                  : "border-transparent text-mute hover:text-ink"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid-asym mt-16 items-start gap-y-14 md:gap-y-12">
        <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, idx) => {
            const layout = layouts[idx % layouts.length];
            return (
              <motion.div
                key={`${active}-${project.slug}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className={cn("col-span-12", layout.wrap, layout.offset)}
              >
                <ProjectCard
                  project={project}
                  index={projects.findIndex((p) => p.slug === project.slug)}
                  ratio={layout.ratio}
                  sizes={layout.sizes}
                  titleSize={idx % layouts.length === 0 || idx % layouts.length === 3 ? "lg" : "md"}
                  revealOnHover
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {visibleProjects.length === 0 && (
        <p className="mt-12 text-sm text-mute">Aucune œuvre dans cette catégorie pour le moment.</p>
      )}
    </div>
  );
}
