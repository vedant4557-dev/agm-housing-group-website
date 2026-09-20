import type { MetadataRoute } from "next";

// Project routes are intentionally excluded — Qala and Elegance live on
// their own dedicated domains (qala.homes, ashianahomes.com), not on AGM
// Housing, so there's nothing here to index for them.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.agmhousing.com";
  return ["", "/about", "/gallery", "/contact"].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
  }));
}
