import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "export", // obligatoire pour next export
  trailingSlash: true, // optionnel, utile pour GitHub Pages
  basePath: "/NOM_DE_REPO", // Remplace NOM_DE_REPO par le nom de ton repo GitHub
};

export default nextConfig;
