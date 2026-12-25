import Link from "next/link";
import { VOCAB } from "@/lib/content";
import { withArticle } from "@/lib/nouns";
import { pageMetadata } from "@/lib/metadata";
import { ArticlePage, De, Section, Table } from "@/components/ArticlePage";

export const metadata = pageMetadata({
  title: "Pennsylvania Dutch Grammar for Beginners",
  description: "Beginner Pennsylvania Dutch grammar: der, die and es, verb charts for to be and to have, plurals, comparisons, questions and the past.",
  path: "/grammar",
});

const VERBS = [
  ["ich (I)", "bin", "hab", "geh", "schaff"],
  ["du (you)", "bischt", "hoscht", "gehscht", "schaffscht"],
  ["er, sie, es (he, she, it)", "is", "hot", "geht", "schafft"],
  ["mir (we)", "sin", "hen", "gehne", "schaffe"],
  ["dihr (you all)", "seid", "hett", "gehnt", "schafft"],
  ["sie (they)", "sin", "hen", "gehne", "schaffe"],
];

const PLURAL_IDS = ["fa-gaul", "fa-kuh", "fh-haus", "fh-bruder", "fh-kind", "ws-blatt", "fa-hinkel", "fa-schof"];
const PLURALS = PLURAL_IDS.flatMap((id) => VOCAB.filter((v) => v.id === id)).map((v) => [
  withArticle(v),
  `die ${v.plural}`,
  v.english,
]);

const QUESTIONS = [
  ["Wer is sell?", "Who is that?"],
  ["Was is sell?", "What is that?"],
  ["Wie bischt du?", "How are you?"],
  ["Wieviel koscht sell?", "How much does that cost?"],
];

const PAST = [
  ["Mir hen gebaut.", "We built.", "baue"],
  ["Mir hen gschafft.", "We worked.", "schaffe"],
  ["Mir hen gholfe.", "We helped.", "helfe"],
  ["Mir hen gedrunke.", "We drank.", "drinke"],
];

export default function GrammarPage() {
  return (
    <ArticlePage
      title="Pennsylvania Dutch Grammar for Beginners"
      intro={
        <p>
          Pennsylvania Dutch nouns are masculine (<De>der</De>), feminine (<De>die</De>) or neuter (<De>es</De>), verbs
          change with the person, and the past is usually built with <De>hawwe</De> (to have). Here is what you need for
          simple sentences.
        </p>
      }
    >
      <Section id="articles" title="The: der, die, es">
        <p>
          Every noun has a gender, so learn the word and its article together: <De>der Gaul</De> (the horse),{" "}
          <De>die Kuh</De> (the cow), <De>es Haus</De> (the house). In the plural, all three become <De>die</De>. The
          word for a or an is <De>en</De>.
        </p>
      </Section>
      <Section id="verbs" title="Verbs in the present">
        <Table
          caption="Present tense of sei, hawwe, geh and schaffe"
          head={["Person", "sei (to be)", "hawwe (to have)", "geh (to go)", "schaffe (to work)"]}
          rows={VERBS}
          deitschColumns={[1, 2, 3, 4]}
        />
        <p>
          <De>Schaffe</De> shows the regular pattern: drop the -e, then add nothing, -scht, -t, -e, -t, -e. You will also
          see <De>iss</De> for <De>is</De>, and the you-all form of <De>hawwe</De> varies by region.
        </p>
      </Section>
      <Section id="plurals" title="Plurals">
        <p>There is no single rule. Many nouns change their vowel, some add an ending, and some don&apos;t change at all.</p>
        <Table caption="Common plurals" head={["One", "More than one", "Meaning"]} rows={PLURALS} deitschColumns={[0, 1]} />
      </Section>
      <Section id="questions" title="Questions">
        <Table caption="Question words" head={["Question", "Meaning"]} rows={QUESTIONS} />
      </Section>
      <Section id="not" title="Saying not">
        <p>
          Use <De>net</De>: <De>Es is net kalt</De> (it isn&apos;t cold).
        </p>
      </Section>
      <Section id="comparing" title="Comparing">
        <p>
          Add -er and use <De>as</De> for than: <De>Der Winder is kelder as der Summer</De> (winter is colder than
          summer). A few change completely, as in English: <De>gut</De> (good) becomes <De>besser</De> (better).
        </p>
      </Section>
      <Section id="past" title="Talking about the past">
        <p>
          Use the right form of <De>hawwe</De>, then put the past form of the verb at the end:{" "}
          <De>Mir hen die Scheier gebaut</De> (we built the barn).
        </p>
        <Table caption="Past tense examples" head={["Deitsch", "English", "From"]} rows={PAST} deitschColumns={[0, 2]} />
      </Section>
      <Section id="lets" title="Let's">
        <p>
          <De>Loss uns</De> plus a verb: <De>Loss uns schaffe!</De> (let&apos;s work!)
        </p>
      </Section>
      <Section title="Put it to use">
        <p>
          <Link href="/" className="font-bold text-sky-700 underline">The lessons</Link> introduce each of these a little
          at a time, and <Link href="/practice" className="font-bold text-sky-700 underline">free practice</Link> lets
          you drill the words behind them.
        </p>
      </Section>
    </ArticlePage>
  );
}
