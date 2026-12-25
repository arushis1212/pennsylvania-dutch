import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UNITS } from "@/content/units";
import { VOCAB, vocabIdsForUnit } from "@/lib/content";
import { examplePhrases } from "@/lib/examples";
import { pageMetadata } from "@/lib/metadata";
import { TOPICS, getTopic } from "@/lib/topics";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";
import { ArticlePage, Section, Table } from "@/components/ArticlePage";
import { WordTable } from "@/components/WordTable";
import { JsonLd } from "@/components/JsonLd";
import { button } from "@/components/ui";

type Props = { params: Promise<{ topic: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map((t) => ({ topic: t.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const topic = getTopic((await params).topic);
  if (!topic) return {};
  return pageMetadata({ title: topic.title, description: topic.description, path: `/words/${topic.slug}` });
}

export default async function TopicPage({ params }: Props) {
  const topic = getTopic((await params).topic);
  const unit = UNITS.find((u) => u.id === topic?.unitId);
  if (!topic || !unit) notFound();

  const ids = new Set(vocabIdsForUnit(unit.id));
  const words = VOCAB.filter((v) => ids.has(v.id));
  const examples = examplePhrases(unit.id);
  const url = `${SITE_URL}/words/${topic.slug}`;

  return (
    <ArticlePage title={topic.title} intro={<p>{topic.intro}</p>}>
      <JsonLd
        data={{
          "@graph": [
            {
              "@type": "LearningResource",
              name: topic.title,
              description: topic.description,
              url,
              inLanguage: ["en", "pdc"],
              learningResourceType: "Vocabulary list",
              educationalLevel: "Beginner",
              isAccessibleForFree: true,
              dateModified: CONTENT_UPDATED,
              teaches: words.map((v) => `${v.deitsh}: ${v.english}`),
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Learn Pennsylvania Dutch", item: SITE_URL },
                { "@type": "ListItem", position: 2, name: topic.title, item: url },
              ],
            },
          ],
        }}
      />
      <div className="mt-5 flex flex-wrap gap-3">
        <Link href={`/lesson/${unit.lessonIds[0]}`} className={button("wheat")}>Learn these words</Link>
        <Link href={`/practice?unit=${unit.id}`} className={button("plain")}>Practice them</Link>
      </div>

      <Section title="Word list">
        <WordTable words={words} caption={topic.title} />
      </Section>

      <Section title="Good to know">
        <ul className="list-disc space-y-2 pl-5">
          {topic.notes.map((n) => <li key={n}>{n}</li>)}
        </ul>
      </Section>

      <Section title="In phrases">
        <Table
          caption={`Example phrases: ${topic.name}`}
          head={["Pennsylvania Dutch", "English"]}
          rows={examples.map((e) => [e.deitsch, e.english])}
        />
      </Section>

      <Section title="More word lists">
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {TOPICS.filter((t) => t.slug !== topic.slug).map((t) => (
            <li key={t.slug}>
              <Link href={`/words/${t.slug}`} className="font-bold text-sky-700 underline">{t.name}</Link>
            </li>
          ))}
        </ul>
      </Section>
    </ArticlePage>
  );
}
