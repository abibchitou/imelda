import type { ReactNode } from "react";
import { isDev } from "@/lib/env";

/** Contenu visible uniquement en développement (notes, champs à compléter). */
export function DevNote({ children }: { children: ReactNode }) {
  if (!isDev) return null;
  return <>{children}</>;
}
