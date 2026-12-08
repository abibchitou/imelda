import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { Plate } from "@/components/ui/Plate";
import { Reveal, RevealFrame } from "@/components/animations/Reveal";

export function Hero() {
  return (
    <section className="page-frame pt-24 lg:pt-28">
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="label">
              {siteConfig.role} — {siteConfig.location}
            </p>
            <h1 className="mt-6 text-[clamp(2.6rem,11vw,4.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em] md:text-[clamp(3.5rem,7.4vw,7rem)] lg:text-[clamp(4rem,6.4vw,6.5rem)]">
              Imelda
              <br />
              <span className="text-accent">Batamoussi</span>.
            </h1>
            <p className="mt-8 max-w-md text-base leading-relaxed text-mute sm:text-lg">
              {siteConfig.tagline}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/portfolio" className="btn btn-primary">
                Découvrir les œuvres <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/about" className="btn btn-ghost">
                Lire le portrait
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          {/* Cercle et astérisque : repères graphiques discrets */}
          <span
            aria-hidden="true"
            className="absolute -right-4 -top-6 hidden h-44 w-44 rounded-full bg-accent lg:block"
          />
          <span
            aria-hidden="true"
            className="absolute -left-6 bottom-10 z-10 hidden text-5xl font-extrabold text-accent lg:block"
          >
            ✳
          </span>
          <RevealFrame className="relative z-[1]">
          <Plate
            src={siteConfig.media.heroPortrait}
            alt="Imelda BATAMOUSSI, scénariste et autrice"
            ratio="aspect-[4/5]"
            className="relative z-[1] !rounded-[2rem]"
            sizes="(max-width: 1024px) 100vw, 42vw"
            priority
            objectPosition="50% 20%"
            hint="Portrait principal : siteConfig.media.heroPortrait"
          />
          </RevealFrame>
        </div>
      </div>
    </section>
  );
}
