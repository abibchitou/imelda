/**
 * Vrai uniquement en développement (`npm run dev`).
 * Sert à afficher les mentions « à renseigner » aux développeurs,
 * sans jamais les montrer aux visiteurs du site en production.
 */
export const isDev = process.env.NODE_ENV !== "production";
