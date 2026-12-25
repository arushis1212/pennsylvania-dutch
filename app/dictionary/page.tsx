import { VOCAB } from "@/lib/content";
import { normalize } from "@/lib/answerCheck";
import { pageMetadata } from "@/lib/metadata";
import { SITE_URL } from "@/lib/site";
import { ArticlePage, De } from "@/components/ArticlePage";
import { DictionarySearch } from "@/components/DictionarySearch";
import { JsonLd } from "@/components/JsonLd";

const WORDS = [...VOCAB].sort((a, b) => normalize(a.deitsh).localeCompare(normalize(b.deitsh)));

export const metadata = pageMetadata({
  title: "Pennsylvania Dutch Dictionary with Pronunciation",
  description: `Search ${VOCAB.length} Pennsylvania Dutch (Deitsch) words and phrases with English meanings, pronunciation, gender and plurals.`,
  path: "/dictionary",
});

export default function DictionaryPage() {
  return (
    <ArticlePage
      title="Pennsylvania Dutch Dictionary"
      intro={
        <p>
          All {VOCAB.length} words and phrases taught in the course, with pronunciation. Nouns show their article
          (<De>der</De>, <De>die</De> or <De>es</De>) and plural where a dictionary gives one.
        </p>
      }
    >
      <JsonLd
        data={{
          "@type": "DefinedTermSet",
          name: "Pennsylvania Dutch Dictionary",
          url: `${SITE_URL}/dictionary`,
          inLanguage: "pdc",
          hasDefinedTerm: WORDS.map((v) => ({
            "@type": "DefinedTerm",
            name: v.deitsh,
            description: `${v.english} (pronounced ${v.phonetic})`,
            url: `${SITE_URL}/dictionary#${v.id}`,
          })),
        }}
      />
      <DictionarySearch words={WORDS} />
    </ArticlePage>
  );
}
