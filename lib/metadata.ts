import type { Metadata } from "next";
import { SITE_NAME } from "./site";

/** Set explicitly: a page's own openGraph block replaces the file-based image. */
const SHARE_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "Dobbin the horse, waving" };

/** Page metadata with a canonical URL and matching social tags. */
export function pageMetadata({ title, description, path }: { title: string; description: string; path: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE_NAME, type: "website", locale: "en_US", images: [SHARE_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [SHARE_IMAGE] },
  };
}
