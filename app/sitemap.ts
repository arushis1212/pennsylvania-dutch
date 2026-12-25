import type { MetadataRoute } from "next";
import { CONTENT_UPDATED, absoluteUrl } from "@/lib/site";
import { TOPICS } from "@/lib/topics";

const PAGES = ["/", "/phrases", "/dictionary", "/grammar", "/pronunciation", "/practice", "/about"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...TOPICS.map((t) => `/words/${t.slug}`)].map((path) => ({
    url: absoluteUrl(path),
    lastModified: CONTENT_UPDATED,
  }));
}
