import { CircleAlert } from "lucide-react";
import { isDev } from "@/lib/env";

interface PendingBadgeProps {
  label: string;
}

/** Repère « information manquante » : affiché en développement uniquement. */
export function PendingBadge({ label }: PendingBadgeProps) {
  if (!isDev) return null;

  return (
    <span className="inline-flex items-center gap-2 border border-accent/50 bg-accent/10 px-3 py-1 text-xs tracking-wide text-ink/80">
      <CircleAlert className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
      {label}
    </span>
  );
}
