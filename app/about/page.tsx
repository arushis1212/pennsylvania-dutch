import Link from "next/link";
import { VOCAB } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { SOURCES } from "@/lib/sources";
import { REPO_URL } from "@/lib/site";
import { ArticlePage, De, Section } from "@/components/ArticlePage";

export const metadata = pageMetadata({
  title: "About DeitschLingo and Its Sources",
  description: "What DeitschLingo is, how its Pennsylvania Dutch lessons were checked, which sources they use and what still needs a native speaker.",
  path: "/about",
});

const unconfirmed = VOCAB.filter((v) => v.sources?.length === 0);

export default function AboutPage() {
  return (
    <ArticlePage
      title="About DeitschLingo"
      intro={
        <p>
          DeitschLingo is a free way to learn the basics of Pennsylvania Dutch. It began as a silly idea about a horse
          who can&apos;t speak the language, and it takes the language itself seriously.
        </p>
      }
    >
      <Section title="How the content was checked">
        <p>
          The first draft was written with AI, which makes confident mistakes in smaller languages. In December 2026 all{" "}
          {VOCAB.length} entries were checked against the sources below. That turned up dozens of errors, from
          German spellings to a word for ladder that actually means leather, and they were fixed.
        </p>
        <p>
          <strong>No native or heritage speaker has reviewed the course yet.</strong> The dictionaries confirm single
          words better than whole sentences, so treat the sentences as a learner&apos;s best effort. If you speak Deitsch,{" "}
          <a href={`${REPO_URL}/issues`} className="font-bold text-sky-700 underline">your corrections are very welcome</a>.
        </p>
        {unconfirmed.length > 0 && (
          <p>
            These {unconfirmed.length} entries are not confirmed by a source yet:{" "}
            <De className="">{unconfirmed.map((v) => v.deitsh.replace(/[?.]$/, "")).join("; ")}</De>.
          </p>
        )}
      </Section>
      <Section title="Sources">
        <ul className="space-y-3">
          {Object.values(SOURCES).map((s) => (
            <li key={s.url}>
              <a href={s.url} className="font-bold text-sky-700 underline">{s.name}</a>
              <span className="block text-wood-700">{s.use}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section title="If you want to go further">
        <p>
          Under <Link href="/progress" className="font-bold text-sky-700 underline">Progress &amp; settings</Link> you can
          open every unit and switch off Hooves. Then use{" "}
          <Link href="/practice" className="font-bold text-sky-700 underline">free practice</Link> to type words from
          memory, and listen to real speakers through the links in the{" "}
          <Link href="/pronunciation" className="font-bold text-sky-700 underline">pronunciation guide</Link>. This course
          teaches the basics. Fluency takes people to talk to.
        </p>
      </Section>
      <Section title="Your progress and privacy">
        <p>
          There is no account. Your progress is saved in your browser, and you can download a backup. The site uses
          Vercel Web Analytics to count visits and Speed Insights to measure how fast pages load.
        </p>
      </Section>
    </ArticlePage>
  );
}
