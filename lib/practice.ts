/**
 * Free practice: unlimited, un-gated drills for learners who want more than the
 * Daily Hex. Two directions - recognising a Deitsch word (pick its meaning) and
 * producing it (type the Deitsch). Results feed the same spaced-repetition cards.
 */

import type { VocabEntry } from "./types";
import type { SrsCard } from "./spacedRepetition";
import { normalize } from "./answerCheck";
import { articlesFor } from "./nouns";
import { shuffle } from "./shuffle";

export type PracticeDirection = "recognize" | "produce";

export const PRACTICE_SESSION_SIZE = 10;

/** Weakest words first (unseen, then lowest box, then longest overdue), then mixed. */
export function buildPracticeDeck(
  pool: readonly VocabEntry[],
  cards: Record<string, SrsCard>,
  size: number = PRACTICE_SESSION_SIZE,
  rng: () => number = Math.random,
): VocabEntry[] {
  const strength = (v: VocabEntry) => cards[v.id]?.box ?? -1;
  const due = (v: VocabEntry) => cards[v.id]?.dueAt ?? 0;
  const weakestFirst = shuffle(pool, rng).sort((a, b) => strength(a) - strength(b) || due(a) - due(b));
  return shuffle(weakestFirst.slice(0, size), rng);
}

/**
 * Every acceptable Deitsch answer for a meaning: synonyms count, and a noun may be
 * typed with its article (but not with the wrong one).
 */
export function deitschAnswersFor(entry: VocabEntry, vocab: readonly VocabEntry[]): string[] {
  const meaning = normalize(entry.english);
  return vocab.filter((v) => normalize(v.english) === meaning).flatMap((v) => [v.deitsh, ...articlesFor(v).map((article) => `${article} ${v.deitsh}`)]);
}
