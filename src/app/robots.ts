import type { MetadataRoute } from "next";

const BASE_URL = "https://www.maritini.co.ke";

// Served at https://www.maritini.co.ke/robots.txt
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin"] }],
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}