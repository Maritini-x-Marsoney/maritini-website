import type { MetadataRoute } from "next";

const BASE_URL = "https://www.maritini.co.ke";

// Served at https://www.maritini.co.ke/sitemap.xml
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE_URL}/menu`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/whats-on`, lastModified: now, changeFrequency: "daily", priority: 0.8 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}