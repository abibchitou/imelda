export interface SocialLink {
  label: string;
  href: string | null; // null = à renseigner avant mise en ligne
}

/**
 * Adresse publique du site, trouvée automatiquement :
 * 1. NEXT_PUBLIC_SITE_URL si elle est renseignée (nom de domaine définitif)
 * 2. l'adresse fournie par Netlify (variable URL) ou par Vercel
 * 3. localhost en développement
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  if (process.env.URL) return process.env.URL.replace(/\/$/, "");
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteConfig = {
  name: "IMELDA BATAMOUSSI",
  role: "SCÉNARISTE · AUTRICE",
  siteUrl: resolveSiteUrl(),
  location: "Bénin",
  tagline: "Des histoires qui interrogent le réel et révèlent l'humain.",
  shortBio:
    "Je suis Imelda BATAMOUSSI, scénariste béninoise. J'explore les histoires, les imaginaires et les expériences humaines à travers différents formats narratifs.",
  contactCta: "Et si nous racontions une nouvelle histoire ?",
  // Variables d'environnement à renseigner dès réception des coordonnées exactes
  contact: {
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "ibatamoussi013@gmail.com",
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || null,
    // Numéro WhatsApp : 01 52 26 10 20 (format international Bénin : +229 01 52 26 10 20)
    whatsapp: process.env.NEXT_PUBLIC_CONTACT_WHATSAPP || "https://wa.me/2290152261020",
  },
  socials: [
    // Imel D'Art : nom d'artiste d'Imelda
    {
      label: "Facebook",
      href: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "https://www.facebook.com/imel.d.art.149715",
    },
    { label: "TikTok", href: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || "https://www.tiktok.com/@imel.dart" },
    { label: "Instagram", href: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || null },
    { label: "LinkedIn", href: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || null },
    { label: "YouTube", href: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || null },
  ] as SocialLink[],
  media: {
    heroPortrait: "/images/portraits/imelda-portrait.jpg" as string | null, // portrait principal, ex: "/images/portraits/imelda-hero.jpg"
    secondaryPortrait: null as string | null, // portrait secondaire (section Parcours), ex: "/images/portraits/imelda-parcours.jpg"
    aboutPortrait: "/images/portraits/imelda-portrait.jpg" as string | null, // page À propos, ex: "/images/portraits/imelda-about.jpg"
  },
};