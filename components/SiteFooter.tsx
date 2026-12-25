import Link from "next/link";
import { FOOTER_LINKS, REPO_URL } from "@/lib/site";
import { TOPICS } from "@/lib/topics";
import { QuiltBand } from "@/components/Motifs";

const linkClass = "text-wood-700 underline-offset-2 hover:text-barn-700 hover:underline";

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-wood-100">
      <QuiltBand />
      <div className="mx-auto grid max-w-3xl gap-8 px-4 py-10 font-body text-sm text-wood-700 sm:grid-cols-2">
        <nav aria-label="Site">
          <h2 className="font-display text-lg text-wood-800">Explore</h2>
          <ul className="mt-2 space-y-1.5">
            {FOOTER_LINKS.map(({ href, label }) => (
              <li key={href}>
                <Link href={href} className={linkClass}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Word lists">
          <h2 className="font-display text-lg text-wood-800">Word lists</h2>
          <ul className="mt-2 space-y-1.5">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link href={`/words/${t.slug}`} className={linkClass}>{t.name}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <p className="sm:col-span-2">
          A free, silly, sincere project. Checked against published dictionaries, not yet reviewed by a
          native speaker. Spotted a mistake?{" "}
          <a href={`${REPO_URL}/issues`} className="font-bold text-barn-700 underline">Tell us on GitHub</a>.
        </p>
      </div>
    </footer>
  );
}
