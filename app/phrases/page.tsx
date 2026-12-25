import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { PHRASE_GROUPS } from "@/lib/phrases";
import { SITE_URL } from "@/lib/site";
import { ArticlePage, De, Section, Table } from "@/components/ArticlePage";
import { JsonLd } from "@/components/JsonLd";

export const metadata = pageMetadata({
  title: "Pennsylvania Dutch Phrases with Pronunciation",
  description: "Everyday Pennsylvania Dutch phrases with pronunciation: hello, good morning, how are you, thank you, goodbye and Merry Christmas.",
  path: "/phrases",
});

const COUNT = PHRASE_GROUPS.reduce((n, g) => n + g.phrases.length, 0);

export default function PhrasesPage() {
  return (
    <ArticlePage
      title="Everyday Pennsylvania Dutch Phrases"
      intro={
        <p>
          The most useful ones first: hello is <De>Hallo</De>, thank you is <De>Danki</De>, goodbye is{" "}
          <De>Mach&apos;s gut</De>, and Merry Christmas is <De>Frehlicher Grischtdaag</De>. Here are {COUNT}{" "}
          phrases with a plain-English guide to saying each one.
        </p>
      }
    >
      <JsonLd
        data={{
          "@type": "LearningResource",
          name: "Everyday Pennsylvania Dutch Phrases",
          url: `${SITE_URL}/phrases`,
          learningResourceType: "Phrasebook",
          inLanguage: ["en", "pdc"],
          isAccessibleForFree: true,
          teaches: PHRASE_GROUPS.flatMap((g) => g.phrases.map((p) => `${p.deitsch}: ${p.english}`)),
        }}
      />
      {PHRASE_GROUPS.map((g) => (
        <Section key={g.title} title={g.title}>
          <Table
            caption={g.title}
            head={["Pennsylvania Dutch", "Say it", "English"]}
            rows={g.phrases.map((p) => [p.deitsch, p.say, p.english])}
          />
        </Section>
      ))}
      <Section title="Say them with confidence">
        <p>
          Capital letters mark the stressed syllable. The{" "}
          <Link href="/pronunciation" className="font-bold text-sky-700 underline">pronunciation guide</Link> explains
          the sounds English doesn&apos;t have and links to recordings of real speakers. Wording varies by community, so
          don&apos;t be surprised to hear another version.
        </p>
      </Section>
    </ArticlePage>
  );
}
