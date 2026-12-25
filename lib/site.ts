/** Site-wide constants for metadata, navigation and structured data. */

export const SITE_NAME = "DeitschLingo";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://deitschlingo.vercel.app").replace(/\/+$/, "");
export const REPO_URL = "https://github.com/arushis1212/pennsylvania-dutch";

/** Search Console ownership token. Public by design; removing it un-verifies the site. */
export const GOOGLE_SITE_VERIFICATION =
  process.env.GOOGLE_SITE_VERIFICATION || "DITY6nfMcIkYB2tKsbrvftS0LKv3xmzTaIj_PP1qJzE";

/** Bump when lesson or reference content changes; feeds the sitemap. */
export const CONTENT_UPDATED = "2026-12-24";

export const SITE_DESCRIPTION =
  "Learn Pennsylvania Dutch (Deitsch) free: 79 bite-size lessons, a sourced dictionary, phrases, grammar and daily review, guided by a horse named Dobbin.";

export const NAV_LINKS = [
  { href: "/", label: "Learn" },
  { href: "/practice", label: "Practice" },
  { href: "/phrases", label: "Phrases" },
  { href: "/dictionary", label: "Dictionary" },
  { href: "/grammar", label: "Grammar" },
] as const;

export const FOOTER_LINKS = [
  ...NAV_LINKS,
  { href: "/pronunciation", label: "Pronunciation" },
  { href: "/progress", label: "Progress & settings" },
  { href: "/about", label: "About & sources" },
] as const;

export const absoluteUrl = (path: string) => `${SITE_URL}${path === "/" ? "" : path}`;
