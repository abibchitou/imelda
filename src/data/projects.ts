export type ProjectCategory =
  | "Cinéma"
  | "Séries"
  | "Animation"
  | "Podcast"
  | "Photographie narrative";

export interface VideoResource {
  title: string;
  platform: "youtube" | "tiktok" | "gdrive";
  url: string | null; // null = lien manquant à fournir
  note?: string; // note de développement (jamais affichée en production)
  thumbnail?: string | null; // capture personnalisée, ex. "/images/projects/avenir-sans-violence/ep1.jpg"
}

export interface SeriesEpisode {
  number: number;
  title: string;
  duration?: string | null;
  synopsis?: string | null;
  videoUrl: string | null; // null = lien YouTube à fournir
  thumbnail?: string | null; // capture d'écran, ex. "/images/projects/avenir-sans-violence/ep1.jpg"
}

export interface NarrativePhotoItem {
  id: string;
  imageUrl: string | null;
  imageAlt: string;
  captionTitle: string;
  textExcerpt: string | null; // null = texte original d'Imelda à intégrer
}

export interface ProjectCredit {
  role: string;
  name: string | null; // null = à renseigner (masqué en production)
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  genre?: "Fiction" | "Documentaire"; // pour le cinéma ; un documentaire pourra être ajouté ici plus tard
  format: string;
  featuredOnHome: boolean;
  year: string | null; // null = à renseigner
  shortNature: string;
  coverRatio?: "landscape" | "square" | "portrait"; // forme du visuel sur la page de l'œuvre (défaut : paysage)
  coverCredit?: string; // crédit photographique du visuel, affiché sous l'image
  coverImage: string | null; // ex: "/images/projects/okoro.jpg"
  synopsis: string | null;
  imeldaContribution: string | null; // null = contribution à confirmer (masquée en production)
  contributionStatus: "confirmed" | "to-confirm";
  videos?: VideoResource[];
  episodes?: SeriesEpisode[];
  narrativeGallery?: NarrativePhotoItem[];
  credits: ProjectCredit[];
  externalLink?: string | null;
  editorialNotes?: string; // note interne, affichée uniquement en développement
}

export const portfolioCategories: Array<"Tout" | ProjectCategory> = [
  "Tout",
  "Cinéma",
  "Séries",
  "Animation",
  "Podcast",
  "Photographie narrative",
];

export const projects: Project[] = [
  {
    slug: "okoro",
    title: "OKORO",
    category: "Cinéma",
    genre: "Fiction",
    format: "Long-métrage",
    featuredOnHome: true,
    year: null,
    shortNature: "Long-métrage de fiction",
    coverImage: "/images/projects/okoro.jpg",
    coverCredit: "Spinoz’Art Photography",
    synopsis: null,
    imeldaContribution: "Co-scénariste de la bande-annonce",
    contributionStatus: "to-confirm",
    videos: [
      {
        title: "Bande-annonce officielle",
        platform: "youtube",
        url: "https://youtu.be/PFd7x1sUkLs",
      },
      {
        title: "Extrait du long-métrage",
        platform: "youtube",
        url: "https://youtu.be/_LSTf1GkLfE",
      },
    ],
    credits: [
      { role: "Co-scénariste (bande-annonce)", name: "Imelda BATAMOUSSI" },
      { role: "Réalisation", name: null },
      { role: "Production", name: null },
    ],
    editorialNotes:
      "Contribution indiquée pour la bande-annonce uniquement. Confirmer les crédits exacts du long-métrage avant publication définitive.",
  },
  {
    slug: "antan",
    title: "ANTAN",
    category: "Cinéma",
    genre: "Fiction",
    format: "Long-métrage",
    featuredOnHome: true,
    year: null,
    shortNature: "Long-métrage",
    coverImage: null,
    synopsis: null,
    imeldaContribution: null,
    contributionStatus: "to-confirm",
    videos: [
      {
        title: "Vidéo",
        platform: "youtube",
        url: "https://youtu.be/cprN7gsFYKM",
      },
    ],
    credits: [
      { role: "Contribution d'Imelda BATAMOUSSI", name: null },
      { role: "Réalisation", name: null },
      { role: "Production", name: null },
    ],
    editorialNotes: "Contribution exacte d'Imelda à confirmer.",
  },
  {
    slug: "avenir-sans-violence",
    title: "AVENIR SANS VIOLENCE",
    category: "Séries",
    format: "Web-série (6 épisodes)",
    featuredOnHome: true,
    year: null,
    shortNature: "Web-série en 6 épisodes",
    coverImage: null,
    synopsis: null,
    imeldaContribution: null,
    contributionStatus: "to-confirm",
    episodes: [
      { number: 1, title: "Épisode 1", duration: null, synopsis: null, videoUrl: "https://youtu.be/217iVHYbBL4" },
      { number: 2, title: "Épisode 2", duration: null, synopsis: null, videoUrl: "https://youtu.be/KIVcNt0gyXM" },
      { number: 3, title: "Épisode 3", duration: null, synopsis: null, videoUrl: "https://youtu.be/NAhwhM_0E9k" },
      { number: 4, title: "Épisode 4", duration: null, synopsis: null, videoUrl: "https://youtu.be/RY1G9oJyZ7s" },
      { number: 5, title: "Épisode 5", duration: null, synopsis: null, videoUrl: "https://youtu.be/7YB6MLV67ak" },
      { number: 6, title: "Épisode 6", duration: null, synopsis: null, videoUrl: "https://youtu.be/GYPyhrsWPSg" },
    ],
    credits: [
      { role: "Scénario", name: null },
      { role: "Réalisation", name: null },
      { role: "Production", name: null },
    ],
    editorialNotes: "Contribution d'Imelda et crédits à confirmer.",
  },
  {
    slug: "mariam",
    title: "MARIAM",
    category: "Cinéma",
    genre: "Fiction",
    format: "Format à confirmer",
    featuredOnHome: false,
    year: null,
    shortNature: "Œuvre audiovisuelle",
    coverImage: "/images/projects/mariam.jpg",
    coverRatio: "square",
    synopsis: null,
    imeldaContribution: null,
    contributionStatus: "to-confirm",
    videos: [
      {
        title: "Visionnage de l'œuvre",
        platform: "gdrive",
        url: "https://drive.google.com/file/d/1ICm_MERB9QSO9MbTdyIxZaQkoenvbAck/view",
        note: "Vérifier que le lien Google Drive est accessible publiquement.",
      },
    ],
    credits: [
      { role: "Contribution d'Imelda BATAMOUSSI", name: null },
      { role: "Production", name: null },
    ],
    editorialNotes:
      "Format et contribution à confirmer. Vérifier que le fichier Drive est partagé en « Tous les utilisateurs disposant du lien » avant publication, sinon le lecteur intégré affichera une erreur.",
  },
  {
    slug: "born-queens",
    title: "BORN QUEENS",
    category: "Photographie narrative",
    format: "Projet de photographie narrative",
    featuredOnHome: true,
    year: null,
    shortNature: "Projet de photographie narrative",
    coverImage: "/images/projects/born-queens.jpg",
    coverRatio: "square",
    synopsis: null,
    imeldaContribution: "Coordinatrice et scénariste",
    contributionStatus: "confirmed",
    videos: [
      {
        title: "Bande-annonce du projet",
        platform: "tiktok",
        url: "https://vm.tiktok.com/ZGdXttnEW/",
      },
    ],
    narrativeGallery: [
      {
        id: "bq-01",
        imageUrl: null,
        imageAlt: "BORN QUEENS — Photographie I",
        captionTitle: "Planche I",
        textExcerpt: null,
      },
      {
        id: "bq-02",
        imageUrl: null,
        imageAlt: "BORN QUEENS — Photographie II",
        captionTitle: "Planche II",
        textExcerpt: null,
      },
      {
        id: "bq-03",
        imageUrl: null,
        imageAlt: "BORN QUEENS — Photographie III",
        captionTitle: "Planche III",
        textExcerpt: null,
      },
    ],
    credits: [
      { role: "Coordination & scénario", name: "Imelda BATAMOUSSI" },
      { role: "Photographie / Direction visuelle", name: null },
    ],
    editorialNotes:
      "Imelda BATAMOUSSI : coordinatrice et scénariste (confirmé par elle). Ne pas lui attribuer la photographie ni la réalisation.",
  },
  {
    slug: "talk-zone",
    title: "TALK ZONE",
    category: "Podcast",
    format: "Podcast",
    featuredOnHome: false,
    year: null,
    shortNature: "Production sonore & échanges",
    coverImage: "/images/projects/talk-zone.jpg",
    coverRatio: "portrait",
    synopsis: null,
    imeldaContribution: null,
    contributionStatus: "to-confirm",
    videos: [
      {
        title: "Découvrir TALK ZONE",
        platform: "tiktok",
        url: "https://vm.tiktok.com/ZN8ayQSeE/",
      },
    ],
    credits: [{ role: "Contribution d'Imelda BATAMOUSSI", name: null }],
    editorialNotes: "Contribution exacte d'Imelda à confirmer.",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((project) => project.featuredOnHome);
}


/**
 * Visuel d'une œuvre : l'image fournie en priorité ; à défaut, la capture
 * (miniature) de sa première vidéo YouTube ou Google Drive.
 * TikTok ne fournit pas de miniature exploitable : l'emplacement reste temporaire.
 */
export function resolveCoverImage(project: Project): string | null {
  if (project.coverImage) return project.coverImage;
  const urls = [
    ...(project.videos ?? []).map((v) => v.url),
    ...(project.episodes ?? []).map((e) => e.videoUrl),
  ];
  for (const url of urls) {
    if (!url) continue;
    const yt = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{11})/);
    if (yt) return `https://img.youtube.com/vi/${yt[1]}/hqdefault.jpg`;
    const drive = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (drive) return `https://drive.google.com/thumbnail?id=${drive[1]}&sz=w1000`;
  }
  return null;
}
