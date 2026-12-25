import { UNITS } from "@/content/units";
import { VOCAB, vocabIdsForUnit } from "@/lib/content";
import { FAQ } from "@/lib/faq";
import { PHRASE_GROUPS } from "@/lib/phrases";
import { topicForUnit } from "@/lib/topics";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/site";

export const dynamic = "force-static";

/** Plain-text guide for AI assistants (llmstxt.org), generated from the same content as the site. */
export function GET() {
  const link = (label: string, path: string, note: string) => `- [${label}](${absoluteUrl(path)}): ${note}`;
  const byId = new Map(VOCAB.map((v) => [v.id, v]));

  const wordLists = UNITS.flatMap((unit) => {
    const topic = topicForUnit(unit.id);
    if (!topic) return [];
    const words = vocabIdsForUnit(unit.id).flatMap((id) => byId.get(id) ?? []);
    return [`### ${topic.title}`, absoluteUrl(`/words/${topic.slug}`), ...words.map((v) => `- ${v.deitsh} (${v.phonetic}): ${v.english}`), ""];
  });

  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "The language is Pennsylvania Dutch (Deitsch, also called Pennsylvania German; ISO 639-3: pdc). Spelling follows the Buffington-Barba-Beam system. Words were checked against published dictionaries. No native speaker has reviewed the course yet.",
    "",
    "## Pages",
    link("Phrases", "/phrases", "greetings, polite phrases and holiday wishes with pronunciation"),
    link("Dictionary", "/dictionary", `${VOCAB.length} entries with gender and plurals`),
    link("Grammar", "/grammar", "articles, verb charts, plurals, questions, comparison and past tense"),
    link("Pronunciation", "/pronunciation", "spelling-to-sound guide and links to native recordings"),
    link("Practice", "/practice", "free unlimited flashcards"),
    link("About and sources", "/about", "how the content was checked, and its limits"),
    "",
    "## Common questions",
    ...FAQ.flatMap(({ q, a }) => [`### ${q}`, a, ""]),
    "## Everyday phrases",
    ...PHRASE_GROUPS.flatMap((g) => g.phrases.map((p) => `- ${p.deitsch} (${p.say}): ${p.english}`)),
    "",
    "## Word lists",
    ...wordLists,
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
