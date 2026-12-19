import type { MetadataRoute } from "next";
import { readSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = readSiteUrl();
  if (!siteUrl) return [];
  const paths = ["", "/services", "/support", "/store", "/about", "/contact"];
  return paths.map((path) => ({
    url: new URL(path || "/", siteUrl).toString(),
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
