import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://phyto-billy-2026.vercel.app/sitemap.xml",
    host: "https://phyto-billy-2026.vercel.app",
  };
}
