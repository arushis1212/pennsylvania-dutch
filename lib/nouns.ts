import type { VocabEntry } from "./types";

/** Articles by gender. Words like "Kossin" take either. */
const ARTICLES = { m: "der", f: "die", n: "es", "m/f": "der/die" } as const;

/** The articles a noun can take; empty when it has no recorded gender. */
export const articlesFor = (v: VocabEntry): string[] => (v.gender ? ARTICLES[v.gender].split("/") : []);

/** "der Gaul", "die Kuh", "es Haus" - or just the word when it isn't a gendered noun. */
export const withArticle = (v: VocabEntry) => (v.gender ? `${ARTICLES[v.gender]} ${v.deitsh}` : v.deitsh);

/** Short grammar facts for a noun: its article form and plural. */
export function nounForms(v: VocabEntry): string[] {
  return [v.gender && withArticle(v), v.plural && `plural: ${v.plural}`].filter((s): s is string => Boolean(s));
}
