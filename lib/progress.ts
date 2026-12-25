/**
 * Progress store - the single source of truth for the learner's state, backed
 * by localStorage (v1 has no backend/auth; PRD Section 9).
 *
 * Orchestrates the pure engines (energy/streak/xp/spacedRepetition). UI reads
 * through the useProgress() hook in /lib/useProgress.ts, never touching
 * localStorage directly.
 */

import {
  EnergyState,
  initialEnergy,
  resolveEnergy,
  spendHoof,
} from "./energy";
import {
  StreakState,
  initialStreak,
  recordActivity,
  dayKey,
} from "./streak";
import { LessonResult, lessonXp } from "./xp";
import {
  SrsCard,
  newCard,
  reviewCard,
  dueCards,
  MAX_BOX,
} from "./spacedRepetition";
import { displayStreak } from "./streak";

const STORAGE_KEY = "deitsh.progress.v1";
const SCHEMA_VERSION = 1;

/**
 * How the learner wants to be paced.
 * - "steady": Hooves and unit unlocks space the course out over weeks (default).
 * - "open": every unit is open and mistakes cost nothing, for serious study.
 */
export type Pace = "steady" | "open";

export interface ProgressState {
  version: number;
  xp: number;
  energy: EnergyState;
  streak: StreakState;
  /** Completed lesson IDs. */
  completedLessons: string[];
  /** SRS cards keyed by vocab id. */
  cards: Record<string, SrsCard>;
  /** Pacing preference - see {@link Pace}. */
  pace: Pace;
  /** Daily XP goal target. */
  dailyGoalTarget: number;
  /** XP earned today, keyed to reset each local day. */
  dailyXp: number;
  dailyXpDay: string | null;
  /** Local day the Daily Hex review was last completed (PRD 6.4). */
  lastReviewDay: string | null;
  /** Small personal collection of completed hexes (streak/history visual). */
  hexCollection: CompletedHex[];
}

/** A finished Daily Hex, saved to the collection. */
export interface CompletedHex {
  day: string;
  segments: number;
}

/** XP awarded for finishing the day's Daily Hex review. */
export const REVIEW_XP = 15;

export function defaultProgress(now: number = Date.now()): ProgressState {
  return {
    version: SCHEMA_VERSION,
    xp: 0,
    energy: initialEnergy(now),
    streak: initialStreak(),
    completedLessons: [],
    cards: {},
    pace: "steady",
    dailyGoalTarget: 50,
    dailyXp: 0,
    dailyXpDay: null,
    lastReviewDay: null,
    hexCollection: [],
  };
}

function isBrowser(): boolean {
  return typeof window !== "undefined" && !!window.localStorage;
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v) && v >= 0;
const isDay = (v: unknown): v is string => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v);

function isCard(v: unknown): v is SrsCard {
  return (
    isRecord(v) &&
    typeof v.vocabId === "string" &&
    [v.box, v.dueAt, v.seen, v.correct].every(isCount) &&
    (v.box as number) <= MAX_BOX &&
    (v.correct as number) <= (v.seen as number)
  );
}

/**
 * Read a saved or imported progress file. Anything malformed falls back to its
 * default field by field; returns null if this isn't a progress file at all.
 */
export function parseProgress(raw: string, now: number = Date.now()): ProgressState | null {
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!isRecord(data) || data.version !== SCHEMA_VERSION) return null;

  const base = defaultProgress(now);
  const { energy, streak } = data;
  const day = (v: unknown) => (isDay(v) ? v : null);
  return {
    ...base,
    xp: isCount(data.xp) ? data.xp : base.xp,
    energy:
      isRecord(energy) && isCount(energy.hooves) && isCount(energy.updatedAt)
        ? resolveEnergy({ hooves: energy.hooves, updatedAt: energy.updatedAt }, now)
        : base.energy,
    streak:
      isRecord(streak) && isCount(streak.count) && isCount(streak.best)
        ? { count: streak.count, best: streak.best, lastActiveDay: day(streak.lastActiveDay) }
        : base.streak,
    completedLessons: Array.isArray(data.completedLessons)
      ? data.completedLessons.filter((id): id is string => typeof id === "string")
      : base.completedLessons,
    cards: isRecord(data.cards)
      ? Object.fromEntries(
          Object.entries(data.cards).filter((e): e is [string, SrsCard] => isCard(e[1]) && e[1].vocabId === e[0]),
        )
      : base.cards,
    pace: data.pace === "open" ? "open" : "steady",
    dailyGoalTarget:
      isCount(data.dailyGoalTarget) && data.dailyGoalTarget > 0 ? data.dailyGoalTarget : base.dailyGoalTarget,
    dailyXp: isCount(data.dailyXp) ? data.dailyXp : base.dailyXp,
    dailyXpDay: day(data.dailyXpDay),
    lastReviewDay: day(data.lastReviewDay),
    hexCollection: Array.isArray(data.hexCollection)
      ? data.hexCollection.filter(
          (h): h is CompletedHex => isRecord(h) && isDay(h.day) && isCount(h.segments),
        )
      : base.hexCollection,
  };
}

/** The progress in storage, or null if there is none or storage is unavailable. */
export function readSavedProgress(now: number = Date.now()): ProgressState | null {
  if (!isBrowser()) return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? parseProgress(raw, now) : null;
  } catch {
    return null; // storage blocked: callers carry on in memory
  }
}

export function loadProgress(now: number = Date.now()): ProgressState {
  return readSavedProgress(now) ?? defaultProgress(now);
}

export function saveProgress(state: ProgressState): void {
  if (!isBrowser()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* storage full / disabled - degrade to in-memory only */
  }
}

/** Reset today's XP counter if the local day rolled over. */
function rolloverDailyXp(state: ProgressState, now: number): ProgressState {
  const today = dayKey(now);
  if (state.dailyXpDay !== today) {
    return { ...state, dailyXp: 0, dailyXpDay: today };
  }
  return state;
}

// ---- Mutations (all return a NEW state; callers persist + re-render) ----

/** Deduct a hoof for a wrong answer (free at the "open" pace). */
export function applyMistake(state: ProgressState, now: number = Date.now()): ProgressState {
  if (state.pace === "open") return state;
  return { ...state, energy: spendHoof(state.energy, now) };
}

/** Record that a specific vocab item was answered (feeds SRS + gating). */
export function applyVocabResult(
  state: ProgressState,
  vocabId: string,
  correct: boolean,
  now: number = Date.now(),
): ProgressState {
  const existing = state.cards[vocabId] ?? newCard(vocabId, now);
  const updated = reviewCard(existing, correct, now);
  return { ...state, cards: { ...state.cards, [vocabId]: updated } };
}

/** Finalize a completed lesson: award XP, mark done, bump streak. */
export function completeLesson(
  state: ProgressState,
  lessonId: string,
  result: LessonResult,
  now: number = Date.now(),
): ProgressState {
  let next = rolloverDailyXp(state, now);
  const liveStreak = displayStreak(next.streak, now);
  const earned = lessonXp(result, liveStreak);

  const completedLessons = next.completedLessons.includes(lessonId)
    ? next.completedLessons
    : [...next.completedLessons, lessonId];

  next = {
    ...next,
    xp: next.xp + earned,
    dailyXp: next.dailyXp + earned,
    completedLessons,
    streak: recordActivity(next.streak, now),
  };
  return next;
}

/**
 * Finalize the Daily Hex review: award XP, save the completed hex, bump streak.
 * Idempotent per local day - completing it twice the same day is a no-op.
 */
export function completeDailyReview(
  state: ProgressState,
  segments: number,
  now: number = Date.now(),
): ProgressState {
  const today = dayKey(now);
  if (state.lastReviewDay === today) return state; // already done today

  let next = rolloverDailyXp(state, now);
  next = {
    ...next,
    xp: next.xp + REVIEW_XP,
    dailyXp: next.dailyXp + REVIEW_XP,
    streak: recordActivity(next.streak, now),
    lastReviewDay: today,
    hexCollection: [...next.hexCollection, { day: today, segments }].slice(-24),
  };
  return next;
}

/** Change the daily XP goal target. */
export function setDailyGoal(state: ProgressState, target: number): ProgressState {
  return { ...state, dailyGoalTarget: target };
}

/** Switch pacing. Opening the barn doors also refills Hooves for the way back. */
export function setPace(state: ProgressState, pace: Pace, now: number = Date.now()): ProgressState {
  return { ...state, pace, energy: pace === "open" ? initialEnergy(now) : state.energy };
}

/** Wipe all progress (settings/debug affordance). */
export function resetProgress(now: number = Date.now()): ProgressState {
  const fresh = defaultProgress(now);
  saveProgress(fresh);
  return fresh;
}

// ---- Derived selectors ----

/**
 * Unit mastery (0..1) for unlock gating (PRD 6.3).
 * Averages per-word accuracy across the ENTIRE unit's vocab, with words
 * never reviewed counting as 0. Reaching the threshold therefore takes both
 * broad coverage of the unit AND accuracy on it - you can't unlock the next unit
 * by answering a single word correctly. E.g. 70% mastery ≈ 70% of the unit's
 * words answered correctly.
 */
export function unitMastery(state: ProgressState, vocabIds: string[]): number {
  if (vocabIds.length === 0) return 1;
  let sum = 0;
  for (const id of vocabIds) {
    const c = state.cards[id];
    if (c && c.seen > 0) sum += c.correct / c.seen;
  }
  return sum / vocabIds.length;
}

/** XP earned today - 0 once the local day has rolled over. */
export function xpToday(state: ProgressState, now: number = Date.now()): number {
  return state.dailyXpDay === dayKey(now) ? state.dailyXp : 0;
}

/** Whether today's Daily Hex has already been completed. */
export function isReviewDoneToday(state: ProgressState, now: number = Date.now()): boolean {
  return state.lastReviewDay === dayKey(now);
}

/**
 * Vocab ids to review today. Prefers SRS-due cards; if nothing is due yet,
 * falls back to already-seen cards (soonest-due first) so the Daily Hex is
 * always a meaningful reinforcement, never an empty screen.
 */
export function dueReviewVocabIds(
  state: ProgressState,
  now: number = Date.now(),
  limit = 6,
): string[] {
  const all = Object.values(state.cards);
  const due = dueCards(all, now, limit);
  if (due.length > 0) return due.map((c) => c.vocabId);
  return [...all]
    .sort((a, b) => a.dueAt - b.dueAt)
    .slice(0, limit)
    .map((c) => c.vocabId);
}

export { STORAGE_KEY };
