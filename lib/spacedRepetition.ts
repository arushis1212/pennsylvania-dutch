/**
 * Lightweight spaced-repetition scheduler (Leitner-style boxes).
 *
 * Drives two things (PRD 6.4 + 6.3):
 *   1. The daily Review deck - which weak words to resurface, and when.
 *   2. Unit unlock gating - a dependent unit stays locked until the learner's
 *      rolling review accuracy on prerequisite material clears a threshold.
 *
 * Pure functions; the per-vocab card map is persisted by /lib/progress.ts.
 */

export interface SrsCard {
  vocabId: string;
  /** Leitner box 0..MAX_BOX. Higher box = longer interval = better known. */
  box: number;
  /** Next timestamp (ms) this card is due for review. */
  dueAt: number;
  /** Rolling correct/seen counters used for unit-unlock accuracy. */
  seen: number;
  correct: number;
}

export const MAX_BOX = 5;

/** Interval per box, in ms. Box 0 = due immediately, then widening gaps. */
const BOX_INTERVALS_MS = [
  0, // 0: right away (just missed)
  4 * 60 * 60 * 1000, // 1: 4 hours
  24 * 60 * 60 * 1000, // 2: 1 day
  3 * 24 * 60 * 60 * 1000, // 3: 3 days
  7 * 24 * 60 * 60 * 1000, // 4: 1 week
  16 * 24 * 60 * 60 * 1000, // 5: ~2.5 weeks
];

export function newCard(vocabId: string, now: number = Date.now()): SrsCard {
  return { vocabId, box: 0, dueAt: now, seen: 0, correct: 0 };
}

/**
 * Update a card after the learner answered an item practicing it. A correct
 * answer only promotes a card that was due - getting a word right five times in
 * one sitting is cramming, and shouldn't postpone it for weeks.
 */
export function reviewCard(card: SrsCard, correct: boolean, now: number = Date.now()): SrsCard {
  const counted = { ...card, seen: card.seen + 1, correct: card.correct + (correct ? 1 : 0) };
  if (correct && now < card.dueAt) return counted;

  const box = correct ? Math.min(MAX_BOX, card.box + 1) : 0;
  return { ...counted, box, dueAt: now + BOX_INTERVALS_MS[box] };
}

/** Cards currently due, weakest (lowest box) first, capped to `limit`. */
export function dueCards(cards: SrsCard[], now: number = Date.now(), limit = 20): SrsCard[] {
  return cards
    .filter((c) => c.dueAt <= now)
    .sort((a, b) => a.box - b.box || a.dueAt - b.dueAt)
    .slice(0, limit);
}
