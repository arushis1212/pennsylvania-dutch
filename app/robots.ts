import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

/** Open to every crawler, including AI search. Game screens opt out with a noindex tag instead. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
