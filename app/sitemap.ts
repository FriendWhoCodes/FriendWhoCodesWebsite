import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

const BASE = "https://friendwhocodes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/about", "/work", "/blog", "/contact", "/holdyourhorses", "/holdyourhorses/age", "/holdyourhorses/privacy", "/holdyourhorses/terms"].map(
    (path) => ({
      url: `${BASE}${path}`,
      lastModified: new Date(),
    })
  );

  const postRoutes = getAllPosts().map((post) => ({
    url: `${BASE}/blog/${post.slug}`,
    lastModified: new Date(post.date),
  }));

  return [...staticRoutes, ...postRoutes];
}
