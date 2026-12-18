import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Variantes à paramètres (CTA suivis, filtre par secteur) : même contenu
        // que la page de base, dont la canonical est déjà l'adresse sans paramètre.
        disallow: ["/admin/", "/api/", "/contact-demo?", "/references?secteur="],
      },
    ],
    sitemap: "https://allianceconsultants.net/sitemap.xml",
  };
}
