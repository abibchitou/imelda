/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pas de configuration ESLint dans ce projet : on n'en bloque pas le build.
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
