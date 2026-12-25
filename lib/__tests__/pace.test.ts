import { describe, it, expect } from "vitest";
import { applyMistake, defaultProgress, parseProgress, setPace, xpToday } from "../progress";
import { MAX_HOOVES } from "../energy";
import { completeLesson } from "../progress";

const NOW = new Date(2026, 6, 24, 10, 0, 0).getTime();
const DAY = 86_400_000;

describe("pace", () => {
  it("spends Hooves at the steady pace but never at the open pace", () => {
    const steady = applyMistake(defaultProgress(NOW), NOW);
    expect(steady.energy.hooves).toBe(MAX_HOOVES - 1);
    const open = applyMistake(setPace(defaultProgress(NOW), "open", NOW), NOW);
    expect(open.energy.hooves).toBe(MAX_HOOVES);
  });

  it("refills Hooves when the doors open", () => {
    const tired = applyMistake(applyMistake(defaultProgress(NOW), NOW), NOW);
    expect(setPace(tired, "open", NOW).energy.hooves).toBe(MAX_HOOVES);
  });
});

describe("parseProgress", () => {
  const saved = completeLesson(defaultProgress(NOW), "greetings-1", { total: 5, correct: 5, mistakes: 0 }, NOW);

  it("round-trips a saved file", () => {
    expect(parseProgress(JSON.stringify(saved), NOW)).toEqual(saved);
  });

  it("keeps progress saved before pacing existed", () => {
    const { pace: _pace, ...old } = saved;
    expect(parseProgress(JSON.stringify(old), NOW)).toEqual(saved);
  });

  it("returns null for files that are not progress", () => {
    for (const raw of ["", "not json", "[]", "null", '{"version":99}']) expect(parseProgress(raw, NOW)).toBeNull();
  });

  it("drops malformed fields and cards instead of crashing", () => {
    const parsed = parseProgress(
      JSON.stringify({ version: 1, xp: "lots", energy: null, cards: { ya: { vocabId: "ya" }, nee: 3 }, hexCollection: [{}] }),
      NOW,
    );
    expect(parsed).toEqual(defaultProgress(NOW));
  });
});

describe("xpToday", () => {
  it("reads zero after midnight, before any new activity", () => {
    const s = completeLesson(defaultProgress(NOW), "x", { total: 1, correct: 1, mistakes: 0 }, NOW);
    expect(xpToday(s, NOW)).toBeGreaterThan(0);
    expect(xpToday(s, NOW + DAY)).toBe(0);
  });
});
