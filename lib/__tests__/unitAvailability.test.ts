import { describe, it, expect } from "vitest";
import { UNITS } from "@/content/units";
import { defaultProgress, setPace } from "../progress";
import { nextLesson, unitAvailability } from "../unitGate";

const NOW = new Date(2026, 6, 24).getTime();
const [greetings, family] = UNITS;

describe("unit availability", () => {
  it("opens only the first unit for a new learner at the steady pace", () => {
    const s = defaultProgress(NOW);
    expect(unitAvailability(greetings, s)).toBe("available");
    expect(UNITS.slice(1).every((u) => unitAvailability(u, s) === "locked")).toBe(true);
  });

  it("opens every unit at the open pace", () => {
    const s = setPace(defaultProgress(NOW), "open", NOW);
    expect(UNITS.every((u) => unitAvailability(u, s) === "available")).toBe(true);
  });

  it("does not re-lock a unit that was already started", () => {
    const s = { ...defaultProgress(NOW), completedLessons: ["family-home-1"] };
    expect(unitAvailability(family, s)).toBe("available");
  });

  it("points at the first unfinished lesson, skipping locked units", () => {
    const s = defaultProgress(NOW);
    expect(nextLesson(s)?.lesson_id).toBe("greetings-0");
    expect(nextLesson({ ...s, completedLessons: greetings.lessonIds })).toBeUndefined();
  });
});
