import type { MetadataRoute } from "next";

const baseUrl = "https://phyto-billy-2026.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "",
    "/plants",
    "/encyclopedia",
    "/encyclopedia/anatomy",
    "/encyclopedia/taxonomy",
    "/research",
    "/diseases",
  ];

  return pages.map((page) => ({
    url: `${baseUrl}${page}`,
    changeFrequency: "weekly",
    priority: page === "" ? 1 : 0.8,
  }));
}
