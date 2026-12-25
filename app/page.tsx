import type { Metadata } from "next";
import Link from "next/link";
import { FAQ } from "@/lib/faq";
import { TOPICS } from "@/lib/topics";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { HomeDashboard } from "@/components/HomeDashboard";
import { Section } from "@/components/ArticlePage";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/", siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

const structuredData = {
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: "en",
    },
    {
      "@type": "WebApplication",
      name: SITE_NAME,
      url: SITE_URL,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Any",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      about: { "@type": "Language", name: "Pennsylvania Dutch", alternateName: ["Deitsch", "Pennsylvania German", "pdc"] },
    },
    {
      "@type": "FAQPage",
      mainEntity: FAQ.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={structuredData} />
      <HomeDashboard />
      <aside aria-label="About Pennsylvania Dutch" className="mx-auto max-w-2xl px-4 font-body text-wood-800">
        <Section title="Look something up">
          <ul className="grid gap-3 sm:grid-cols-2">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link
                  href={`/words/${t.slug}`}
                  className="block rounded-chunky border-4 border-wood-200 bg-white px-4 py-3 font-bold shadow-pop-sm transition hover:border-sky-500"
                >
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
          <p>
            Or browse the <Link href="/dictionary" className="font-bold text-sky-700 underline">full dictionary</Link>,{" "}
            <Link href="/phrases" className="font-bold text-sky-700 underline">everyday phrases</Link> and{" "}
            <Link href="/grammar" className="font-bold text-sky-700 underline">grammar guide</Link>.
          </p>
        </Section>
        <Section title="Questions people ask">
          <dl className="space-y-5">
            {FAQ.map(({ q, a }) => (
              <div key={q}>
                <dt className="font-display text-xl text-wood-900">{q}</dt>
                <dd className="mt-1">{a}</dd>
              </div>
            ))}
          </dl>
        </Section>
      </aside>
      <SiteFooter />
    </>
  );
}
