/**
 * Review question builder (PRD 6.4), shared by the Daily Hex and free practice.
 * Turns vocab ids into 4-option "what does this mean?" questions. Pure + testable.
 */

import type { VocabEntry } from "./types";
import { shuffle } from "./shuffle";

export interface ReviewQuestion {
  vocabId: string;
  deitsh: string;
  phonetic: string;
  /** "What does X mean?" - the learner picks the English meaning. */
  options: string[];
  answer: string;
}

const DISTRACTOR_COUNT = 3;

/** Words needed for a full set of options. */
export const MIN_POOL_SIZE = DISTRACTOR_COUNT + 1;

/**
 * Build a question per vocab id (skipping ids with no vocab entry). Distractors
 * are other, distinct meanings from `vocab`.
 */
export function buildReviewSession(
  vocabIds: string[],
  vocab: readonly VocabEntry[],
  rng: () => number = Math.random,
): ReviewQuestion[] {
  const byId = new Map(vocab.map((v) => [v.id, v]));
  const meanings = [...new Set(vocab.map((v) => v.english))];

  return vocabIds.flatMap((id) => {
    const entry = byId.get(id);
    if (!entry) return [];
    const distractors = shuffle(
      meanings.filter((m) => m !== entry.english),
      rng,
    ).slice(0, DISTRACTOR_COUNT);
    return [
      {
        vocabId: id,
        deitsh: entry.deitsh,
        phonetic: entry.phonetic,
        options: shuffle([entry.english, ...distractors], rng),
        answer: entry.english,
      },
    ];
  });
}
