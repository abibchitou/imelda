export type UniverseBlockType = "photo" | "behind-the-scenes" | "text-excerpt" | "reflection";

export interface CreativeUniverseEntry {
  id: string;
  type: UniverseBlockType;
  label: string;
  title: string;
  projectRef?: string | null;
  imageUrl?: string | null;
  imageAlt?: string;
  imageRatio?: "landscape" | "portrait";
  content: string | null; // null = contenu original à ajouter ultérieurement
}

export const creativeUniverseEntries: CreativeUniverseEntry[] = [
  {
    id: "cu-01",
    type: "behind-the-scenes",
    label: "Coulisses de production",
    title: "Photographies de tournage",
    projectRef: null,
    imageUrl: "/images/universe/tournage-trepied.jpg",
    imageAlt: "Deux personnes préparent une caméra sur trépied lors d'un tournage en extérieur",
    imageRatio: "portrait",
    content: null,
  },
  {
    id: "cu-05",
    type: "behind-the-scenes",
    label: "Coulisses de production",
    title: "Sur le tournage",
    projectRef: null,
    imageUrl: "/images/universe/tournage-camera.jpg",
    imageAlt: "Une jeune femme cadre à la caméra montée sur trépied",
    imageRatio: "landscape",
    content: null,
  },
  {
    id: "cu-02",
    type: "text-excerpt",
    label: "Écriture",
    title: "Extraits de textes & notes d'intention",
    projectRef: null,
    imageUrl: null,
    content: null,
  },
  {
    id: "cu-03",
    type: "photo",
    label: "Inspirations",
    title: "Recherches visuelles & atmosphères",
    projectRef: null,
    imageUrl: null,
    imageAlt: "Image d'inspiration à intégrer",
    content: null,
  },
  {
    id: "cu-04",
    type: "reflection",
    label: "Démarche narrative",
    title: "Réflexions autour de l'écriture",
    projectRef: null,
    imageUrl: null,
    content: null,
  },
];