import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: "https://example.com", lastModified: new Date(), priority: 1 },
    { url: "https://example.com/course", lastModified: new Date(), priority: 0.9 },
  ];
}
