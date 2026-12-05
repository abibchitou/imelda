import { creativeUniverseEntries } from "@/data/creative-universe";
import { isDev } from "@/lib/env";

export interface NavItem {
  label: string;
  href: string;
}

/**
 * L'« Univers créatif » n'apparaît dans la navigation que s'il contient
 * de la matière réelle (texte ou image). En développement, il reste visible
 * pour permettre de le compléter.
 */
export const hasCreativeUniverseContent = creativeUniverseEntries.some(
  (entry) => Boolean(entry.content || entry.imageUrl)
);

const allNavigation: NavItem[] = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/about" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Univers créatif", href: "/creative-universe" },
  { label: "Contact", href: "/contact" },
];

export const mainNavigation: NavItem[] = allNavigation.filter(
  (item) => item.href !== "/creative-universe" || hasCreativeUniverseContent || isDev
);
