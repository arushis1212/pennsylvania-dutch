/** Structured data for search engines and AI assistants. */
export function JsonLd({ data }: { data: object }) {
  // Escape "<" so content can never close the script tag early.
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
