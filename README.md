# Portfolio — Imelda BATAMOUSSI

Next.js (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion

## Lancer en local
```bash
npm install
cp .env.example .env.local   # puis renseigner les variables
npm run dev
```
En développement (`npm run dev`), les mentions « à renseigner » sont visibles. En production, elles sont masquées.

## Déployer
Pousser le dossier sur GitHub, puis importer le dépôt dans Netlify ou Vercel.
Commande de build : `npm run build` — laisser « Publish directory » vide.
Variables à définir sur la plateforme : voir `.env.example`.

## Contenus à compléter
Voir `src/data/` (projets, coordonnées, univers créatif) et `public/images/`.

## Médias à fournir (direction « Éditorial cinéma »)
Aucune photographie n'est inventée : tant qu'un média manque, un cadre temporaire propre s'affiche.
- Portrait principal → `public/images/portraits/` puis `siteConfig.media.heroPortrait` (`src/data/site-config.ts`)
- Portrait secondaire (section Parcours de l'accueil) → `siteConfig.media.secondaryPortrait`
- Portrait de la page À propos → `siteConfig.media.aboutPortrait`
- Visuels des œuvres → `public/images/projects/` puis `coverImage` dans `src/data/projects.ts`
- Photographies et textes de BORN QUEENS → `narrativeGallery` (`imageUrl`, `textExcerpt`)
- Le lien « Univers créatif » n'apparaît en production que si `src/data/creative-universe.ts` contient du texte ou une image.
