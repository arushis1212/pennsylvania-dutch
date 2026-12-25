"use client";

/**
 * React binding for the progress store. Holds the ProgressState in component
 * state, persists every mutation to localStorage, and re-resolves time-based
 * Hoof regen on a light interval so the UI countdown stays live.
 */

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ProgressState,
  loadProgress,
  readSavedProgress,
  STORAGE_KEY,
  saveProgress,
  applyMistake,
  applyVocabResult,
  completeLesson,
  completeDailyReview,
  setDailyGoal,
  setPace,
  parseProgress,
  type Pace,
  resetProgress,
  defaultProgress,
} from "./progress";
import { resolveEnergy } from "./energy";
import type { LessonResult } from "./xp";

export function useProgress() {
  // Start from a deterministic default so server + first client render match;
  // hydrate from localStorage in an effect to avoid SSR mismatch.
  const [state, setState] = useState<ProgressState>(() => defaultProgress());
  const [hydrated, setHydrated] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  useEffect(() => {
    setState(loadProgress());
    setHydrated(true);
  }, []);

  const commit = useCallback((next: ProgressState) => {
    stateRef.current = next;
    saveProgress(next);
    setState(next);
  }, []);

  // Build every change on what is saved right now, not on this tab's memory, so
  // a tab left open can't overwrite progress made in another one.
  const update = useCallback(
    (change: (current: ProgressState) => ProgressState) =>
      commit(change(readSavedProgress() ?? stateRef.current)),
    [commit],
  );

  // Show progress made in other tabs as it happens.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) setState(loadProgress());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // Keep Hoof regen fresh on screen. Regen is derived from timestamps, so this
  // never needs to write to storage.
  useEffect(() => {
    if (!hydrated) return;
    const id = window.setInterval(() => {
      const { energy } = stateRef.current;
      const resolved = resolveEnergy(energy);
      if (resolved.hooves !== energy.hooves) setState({ ...stateRef.current, energy: resolved });
    }, 60_000);
    return () => window.clearInterval(id);
  }, [hydrated]);

  const actions = {
    mistake: () => update((s) => applyMistake(s)),
    recordVocab: (vocabId: string, correct: boolean) =>
      update((s) => applyVocabResult(s, vocabId, correct)),
    finishLesson: (lessonId: string, result: LessonResult) =>
      update((s) => completeLesson(s, lessonId, result)),
    finishReview: (segments: number) =>
      update((s) => completeDailyReview(s, segments)),
    setGoal: (target: number) => update((s) => setDailyGoal(s, target)),
    setPace: (pace: Pace) => update((s) => setPace(s, pace)),
    /** Replace progress from an exported file. Returns false if it isn't one. */
    importProgress: (raw: string): boolean => {
      const next = parseProgress(raw);
      if (next) commit(next);
      return next !== null;
    },
    reset: () => commit(resetProgress()),
  };

  return { state, hydrated, actions };
}

export type ProgressActions = ReturnType<typeof useProgress>["actions"];
