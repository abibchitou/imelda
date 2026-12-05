import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { PortfolioGrid } from "@/components/projects/PortfolioGrid";
import { Reveal } from "@/components/animations/Reveal";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Œuvres et collaborations d'Imelda BATAMOUSSI : cinéma, séries, animation, podcast et photographie narrative.",
};

export default function PortfolioPage() {
  const total = projects.length;

  return (
    <div className="page-frame pb-12 pt-32 lg:pt-40">
      <Reveal>
        <div className="grid-asym gap-y-8">
          <div className="col-span-12 lg:col-span-9">
            <p className="meta">Archive — {String(total).padStart(2, "0")} œuvres</p>
            <h1 className="section-title mt-4 text-[clamp(3.5rem,12vw,11rem)]">
              Archive <em>des œuvres</em>
            </h1>
          </div>
          <p className="col-span-12 max-w-md self-end text-base leading-relaxed text-ink/75 md:col-span-6 lg:col-span-3">
            Longs-métrages, web-série, podcast et écriture pour photographie narrative.
          </p>
        </div>
      </Reveal>

      <div className="mt-16">
        <PortfolioGrid projects={projects} />
      </div>
    </div>
  );
}
