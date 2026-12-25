import { pageMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import { ArticlePage, De, Section, Table } from "@/components/ArticlePage";

export const metadata = pageMetadata({
  title: "Pennsylvania Dutch Pronunciation and Spelling Guide",
  description: "How to pronounce Pennsylvania Dutch: vowels, consonants and spelling, with a plain-English key and links to native recordings.",
  path: "/pronunciation",
});

const VOWELS = [
  ["aa", "aw in law", "Daag (dawk), day"],
  ["a", "a in father, but short", "Katz (kahts), cat"],
  ["e", "e in bed", "Bett (bet), bed"],
  ["ee, eh", "ay in day", "zwee (tsvay), two"],
  ["ei", "y in my", "drei (dry), three"],
  ["i", "i in sit", "Disch (dish), table"],
  ["ie", "ee in see", "vier (feer), four"],
  ["au", "ow in cow", "Haus (howss), house"],
  ["oi", "oy in boy", "Hoi (hoy), hay"],
  ["o", "o in go, or short as in off", "Brot (broht), bread"],
  ["u", "oo in moon, or uu as in book", "Kuh (koo), cow"],
];

const CONSONANTS = [
  ["ch", "a soft, breathy h, as in Scottish loch. We write kh", "Woch (vokh), week"],
  ["w, ww", "close to an English v", "Wasser (VAHSS-er), water"],
  ["v", "f in most words", "vier (feer), four"],
  ["z, tz", "ts in cats", "Zeit (tsite), time"],
  ["s", "always s, never z", "Sunn (suun), sun"],
  ["sch", "sh in ship", "Fleesch (flaysh), meat"],
  ["y", "y in yes", "Yaahr (yawr), year"],
  ["final b, d, g", "harden to p, t, k", "Hund (huunt), dog"],
  ["g between vowels", "softer than English g. We write gh", "Regge (REGH-eh), rain"],
];

export default function PronunciationPage() {
  return (
    <ArticlePage
      title="How to Pronounce Pennsylvania Dutch"
      intro={
        <p>
          Pennsylvania Dutch is spelled much as it sounds. Three habits get you most of the way: say{" "}
          <De>w</De> like v, <De>z</De> like ts, and <De>aa</De> like the aw in law.
        </p>
      }
    >
      <Section title="Vowels">
        <Table caption="Vowel sounds" head={["Spelling", "Sounds like", "Example"]} rows={VOWELS} />
      </Section>
      <Section title="Consonants">
        <Table caption="Consonant sounds" head={["Spelling", "Sounds like", "Example"]} rows={CONSONANTS} />
      </Section>
      <Section title="Why spellings differ">
        <p>
          There is no single official spelling. This site follows the Buffington-Barba-Beam system, which is based on
          German and used by the main dictionaries. Other writers use English-style spelling, so you may also see{" "}
          <De>Deitsh</De> for <De>Deitsch</De>. Lessons accept many common variants.
        </p>
      </Section>
      <Section title="Hear real speakers">
        <p>
          A written guide only goes so far, and we would rather have no audio than a German computer voice teaching the
          wrong sounds. These have the real thing:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a href={SOURCES.mki.url} className="font-bold text-sky-700 underline">Max Kade Institute</a>: samples of
            Amish, Mennonite and other speakers from several regions.
          </li>
          <li>
            <a href={SOURCES.padutch101.url} className="font-bold text-sky-700 underline">PA Dutch 101</a>: free video
            lessons.
          </li>
          <li>
            <a href={SOURCES.omniglot.url} className="font-bold text-sky-700 underline">Omniglot</a>: more phrases, with
            links to recordings.
          </li>
        </ul>
      </Section>
    </ArticlePage>
  );
}
